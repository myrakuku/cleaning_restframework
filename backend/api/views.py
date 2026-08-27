from django.contrib.auth import authenticate, login, logout
from django.contrib.auth.models import User
from django.shortcuts import get_object_or_404
from django.utils import timezone
from django.utils.decorators import method_decorator
from django.views.decorators.csrf import ensure_csrf_cookie
from rest_framework import generics, permissions, status
from rest_framework.response import Response
from rest_framework.views import APIView
from .models import Application, ApplicationDetail, FollowUpLog
from .serializers import (
    ApplicationSerializer,
    ApplicationCreateSerializer,
    ApplicationDetailSerializer,
    FollowUpLogSerializer, 
    UserSerializer,
)
from rest_framework.pagination import PageNumberPagination


# ── 登入 / 登出 ──
@method_decorator(ensure_csrf_cookie, name='dispatch')   # 設定 csrftoken cookie
class LoginView(APIView):
    permission_classes = [permissions.AllowAny]
    def post(self, request):
        user = authenticate(request,
                            username=request.data.get('username'),
                            password=request.data.get('password'))
        if user:
            login(request, user)
            return Response({'id': user.id, 'username': user.username,
                             'is_staff': user.is_staff,
                             'is_superuser': user.is_superuser})
        return Response({'error': '帳號或密碼錯誤'}, status=400)

class LogoutView(APIView):
    def post(self, request):
        logout(request)
        return Response({'message': '已登出'})

# ── 公開：提交申請 ──
class ApplicationCreateView(generics.CreateAPIView):
    serializer_class = ApplicationCreateSerializer
    permission_classes = [permissions.AllowAny]
    def perform_create(self, serializer):
        app = serializer.save()
        ApplicationDetail.objects.create(application=app)

class ApplicationPagination(PageNumberPagination):
    page_size = 10                 # 每頁預設 10 筆
    page_size_query_param = 'page_size'   # 前端可用 ?page_size=20 改變
    max_page_size = 100


class ApplicationListView(generics.ListAPIView):
    serializer_class = ApplicationSerializer
    permission_classes = [permissions.IsAuthenticated]
    pagination_class = ApplicationPagination

    def get_queryset(self):
        qs = Application.objects.select_related('assigned_to') \
                                .prefetch_related('logs', 'detail')
        p = self.request.query_params
        if s := p.get('status'):
            qs = qs.filter(status=s)
        if pay := p.get('payment_status'):
            qs = qs.filter(payment_status=pay)
        if y := p.get('year'):
            qs = qs.filter(completed_at__year=y)
        if m := p.get('month'):
            qs = qs.filter(completed_at__month=m)
        return qs

    # ★ 允許 ?no_pagination=1 時回傳全部（給 Finance 統計用，不分頁）
    def paginate_queryset(self, queryset):
        if self.request.query_params.get('no_pagination') == '1':
            return None          # 不分頁 → 回傳完整 array
        return super().paginate_queryset(queryset)


class ApplicationDetailView(generics.RetrieveAPIView):
    serializer_class = ApplicationSerializer
    permission_classes = [permissions.IsAuthenticated]
    queryset = Application.objects.all()

# ── ⛔ 專用動作：按「聯繫」→ 寫入 contacted_at，之後不可改 ──
class MarkContactedView(APIView):
    permission_classes = [permissions.IsAuthenticated]
    def post(self, request, pk):
        app = get_object_or_404(Application, pk=pk)
        if app.status != 'pending_contact':
            return Response({'error': '此申請已聯繫過，聯繫時間無法更改'}, status=400)
        app.status = 'contacted'
        app.contacted_at = timezone.now()          # ← 按下當下
        app.save(update_fields=['status', 'contacted_at', 'updated_at'])
        FollowUpLog.objects.create(application=app, user=request.user,
                                   action='contact', note='已聯繫客人')
        return Response(ApplicationSerializer(app).data)

# ── ⛔ 專用動作：按「已完成」→ 寫入 completed_at，之後不可改 ──
class MarkCompletedView(APIView):
    permission_classes = [permissions.IsAuthenticated]
    def post(self, request, pk):
        app = get_object_or_404(Application, pk=pk)
        if app.status != 'contacted':
            return Response({'error': '只有「已聯繫」的申請可以標示已完成'}, status=400)
        app.status = 'completed'
        app.completed_at = timezone.now()          # ← 按下當下
        app.payment_status = 'unpaid'              # 預設未找數，等 Admin 改
        app.save(update_fields=['status', 'completed_at', 'payment_status', 'updated_at'])
        FollowUpLog.objects.create(application=app, user=request.user,
                                   action='completed', note='工程已完成')
        return Response(ApplicationSerializer(app).data)

# ── 標示「未採納」（staff / admin 都可以）──
class MarkNotAcceptedView(APIView):
    permission_classes = [permissions.IsAuthenticated]
    def post(self, request, pk):
        app = get_object_or_404(Application, pk=pk)
        if app.status != 'contacted':
            return Response({'error': '只有「已聯繫」的申請可標示未採納'}, status=400)
        app.status = 'not_accepted'
        app.save(update_fields=['status', 'updated_at'])
        FollowUpLog.objects.create(application=app, user=request.user,
                                   action='note', note='未採納（潛在客，可再報價）')
        return Response(ApplicationSerializer(app).data)

# ── 🔁 客人反悔：Admin & Staff，未採納 → 轉回跟進中 ──
class ReopenView(APIView):
    permission_classes = [permissions.IsAdminUser]      # 只有 Admin
    def post(self, request, pk):
        app = get_object_or_404(Application, pk=pk)
        if app.status != 'not_accepted':
            return Response({'error': '只有「未採納」的申請可以轉回跟進中'}, status=400)
        app.status = 'contacted'                        # 保留原 contacted_at
        app.save(update_fields=['status', 'updated_at'])
        FollowUpLog.objects.create(application=app, user=request.user,
                                   action='note', note='客人反悔，轉回跟進中')
        return Response(ApplicationSerializer(app).data)

# ── 💰 付款狀態：Admin 專屬 ──
class PaymentStatusView(APIView):
    permission_classes = [permissions.IsAdminUser]
    def patch(self, request, pk):
        app = get_object_or_404(Application, pk=pk)
        if app.status != 'completed':
            return Response({'error': '只有「已完成」申請可設定找數狀態'}, status=400)
        pay = request.data.get('payment_status')
        if pay not in ['paid', 'unpaid']:
            return Response({'error': 'payment_status 必須是 paid 或 unpaid'}, status=400)
        app.payment_status = pay
        app.save(update_fields=['payment_status', 'updated_at'])
        return Response(ApplicationSerializer(app).data)

# ── 補充資料（staff/admin）──
class ApplicationDetailUpdateView(generics.RetrieveUpdateAPIView):
    serializer_class = ApplicationDetailSerializer
    permission_classes = [permissions.IsAuthenticated]

    def get_object(self):
        app = Application.objects.get(pk=self.kwargs['pk'])
        obj, _ = ApplicationDetail.objects.get_or_create(application=app)
        return obj

    def perform_update(self, serializer):
        app = serializer.instance.application
        if st := self.request.data.get('service_type'):      # ← 新增
            app.service_type = st
            app.save(update_fields=['service_type', 'updated_at'])
        serializer.save(updated_by=self.request.user)

# ── 跟進紀錄：GET 列表 + POST 新增（同一個 URL）──
class FollowUpView(APIView):
    permission_classes = [permissions.IsAuthenticated]

    def get(self, request, pk):
        logs = FollowUpLog.objects.filter(application_id=pk)
        return Response(FollowUpLogSerializer(logs, many=True).data)

    def post(self, request, pk):
        app = get_object_or_404(Application, pk=pk)
        log = FollowUpLog.objects.create(
            application=app,
            user=request.user,
            action=request.data.get('action', 'note'),
            note=request.data.get('note', ''),
        )
        return Response(FollowUpLogSerializer(log).data, status=201)

# ── Staff 名單（指派用）──
class StaffListView(generics.ListAPIView):
    serializer_class = UserSerializer
    permission_classes = [permissions.IsAuthenticated]
    queryset = User.objects.filter(is_staff=True)

# ── 📊 Admin 專屬：Staff 進度總覽 ──
class StaffProgressView(APIView):
    permission_classes = [permissions.IsAdminUser]
    def get(self, request):
        result = []
        for s in User.objects.filter(is_staff=True):
            qs = Application.objects.filter(assigned_to=s)
            result.append({
                'username': s.username,
                'total': qs.count(),
                'pending_contact': qs.filter(status='pending_contact').count(),
                'contacted': qs.filter(status='contacted').count(),
                'completed': qs.filter(status='completed').count(),
                'not_accepted': qs.filter(status='not_accepted').count(),
                'paid': qs.filter(payment_status='paid').count(),
            })
        return Response(result)

# ── 🔓 Admin 專屬：可把狀態改成任意值 ──
class AdminSetStatusView(APIView):
    permission_classes = [permissions.IsAdminUser]   # 只有 Admin

    def patch(self, request, pk):
        app = get_object_or_404(Application, pk=pk)
        status = request.data.get('status')
        valid = dict(Application.STATUS_CHOICES)

        if status not in valid:
            return Response({'error': '無效的狀態'}, status=400)

        now = timezone.now()
        # 時間戳自動維護（不會覆蓋已存在的時間）
        if status == 'contacted' and not app.contacted_at:
            app.contacted_at = now
        if status == 'completed':
            if not app.completed_at:
                app.completed_at = now
            if not app.payment_status:
                app.payment_status = 'unpaid'

        app.status = status
        app.save()

        # 留下審計紀錄
        FollowUpLog.objects.create(
            application=app, user=request.user, action='note',
            note=f'Admin 將狀態更改為「{valid[status]}」'
        )
        return Response(ApplicationSerializer(app).data)
    
# ── 🔓 Staff 專屬：可自由轉狀態，但「已完成」鎖死不能轉走 ──
class StaffSetStatusView(APIView):
    permission_classes = [permissions.IsAuthenticated]

    def patch(self, request, pk):
        app = get_object_or_404(Application, pk=pk)
        status = request.data.get('status')
        valid = dict(Application.STATUS_CHOICES)

        if status not in valid:
            return Response({'error': '無效的狀態'}, status=400)

        # ⛔ 規則：已完成鎖死，staff 不能轉去其他狀態（admin 才可）
        if app.status == 'completed' and status != 'completed':
            return Response(
                {'error': '已完成申請不能轉去其他狀態（只有 Admin 可修改）'},
                status=403,
            )

        now = timezone.now()
        # 時間戳自動維護（不會覆蓋已存在的時間）
        if status == 'contacted' and not app.contacted_at:
            app.contacted_at = now
        if status == 'completed':
            if not app.completed_at:
                app.completed_at = now
            if not app.payment_status:
                app.payment_status = 'unpaid'

        app.status = status
        app.save()

        FollowUpLog.objects.create(
            application=app, user=request.user, action='note',
            note=f'Staff 將狀態更改為「{valid[status]}」',
        )
        return Response(ApplicationSerializer(app).data)

