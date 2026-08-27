from django.urls import path
from . import views

urlpatterns = [
    path('auth/login/', views.LoginView.as_view()),
    path('auth/logout/', views.LogoutView.as_view()),

    path('applications/', views.ApplicationCreateView.as_view()),                 # 公開
    path('applications/list/', views.ApplicationListView.as_view()),
    path('applications/<int:pk>/', views.ApplicationDetailView.as_view()),

    # 動作端點（時間戳在 server 鎖死）
    path('applications/<int:pk>/contact/', views.MarkContactedView.as_view()),
    path('applications/<int:pk>/complete/', views.MarkCompletedView.as_view()),
    path('applications/<int:pk>/not-accepted/', views.MarkNotAcceptedView.as_view()),
    path('applications/<int:pk>/reopen/', views.ReopenView.as_view()),            # Admin
    path('applications/<int:pk>/payment/', views.PaymentStatusView.as_view()),    # Admin
    path('applications/<int:pk>/admin-status/', views.AdminSetStatusView.as_view()),
    path('applications/<int:pk>/staff-status/', views.StaffSetStatusView.as_view()),



    path('applications/<int:pk>/detail/', views.ApplicationDetailUpdateView.as_view()),
    path('applications/<int:pk>/followups/', views.FollowUpView.as_view()),

    path('staff/', views.StaffListView.as_view()),
    path('staff-progress/', views.StaffProgressView.as_view()),                   # Admin
]
