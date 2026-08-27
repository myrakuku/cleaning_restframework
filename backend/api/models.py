from django.db import models
from django.contrib.auth.models import User

class Application(models.Model):
    SERVICE_TYPES = [
        ('office', '辦公室清潔'), ('home', '家居清潔'), ('deep', '深層清潔'),
        ('renovation', '裝修後清潔'), ('move_in', '入伙前清潔'),
        ('carpet', '洗地毯'), ('floor', '地板打蠟／拋光'),
        ('window', '玻璃幕牆／抹窗'), ('other', '其他'),
    ]
    STATUS_CHOICES = [
        ('pending_contact', '待聯繫'),
        ('contacted',       '已聯繫（跟進中）'),
        ('completed',       '已完成'),
        ('not_accepted',    '未採納（潛在客）'),
    ]
    PAYMENT_CHOICES = [
        ('unpaid', '未找數'),
        ('paid',   '已找數'),
    ]

    # ── 客人申請表資料 ──
    salutation  = models.CharField('稱呼', max_length=20)
    phone       = models.CharField('電話', max_length=20)
    whatsapp    = models.CharField('WhatsApp', max_length=20, blank=True)
    email       = models.EmailField('Email', blank=True)
    company     = models.CharField('公司', max_length=100, blank=True)
    district    = models.CharField('地區', max_length=50)
    square_feet = models.CharField('尺數', max_length=50, blank=True)
    remark      = models.TextField('備注', blank=True)

    # ── staff 補充（可選）──
    service_type = models.CharField('服務類型', max_length=20,
                                    choices=SERVICE_TYPES, blank=True)

    # ── 狀態 ──
    status = models.CharField('狀態', max_length=20,
                              choices=STATUS_CHOICES, default='pending_contact')
    payment_status = models.CharField('付款狀態', max_length=10,
                                      choices=PAYMENT_CHOICES, blank=True)

    # ── ⛔ 不可更改時間戳（由 server 按下當下寫入）──
    contacted_at = models.DateTimeField('聯繫時間', null=True, blank=True)
    completed_at = models.DateTimeField('完成時間', null=True, blank=True)

    # ── 誰處理 ──
    assigned_to = models.ForeignKey(User, verbose_name='負責Staff', null=True,
                                    blank=True, on_delete=models.SET_NULL,
                                    related_name='applications')

    created_at = models.DateTimeField(auto_now_add=True)
    updated_at = models.DateTimeField(auto_now=True)

    class Meta:
        ordering = ['-created_at']


class ApplicationDetail(models.Model):
    """Staff/Admin 補充資料（客人看不到）"""
    application = models.OneToOneField(Application, related_name='detail',
                                       on_delete=models.CASCADE)
    detailed_address = models.TextField('詳細地址', blank=True)
    cleaning_scope   = models.TextField('清潔範圍', blank=True)
    access_info      = models.TextField('進入方式/鎖匙/密碼', blank=True)
    internal_notes   = models.TextField('內部備註', blank=True)
    updated_by = models.ForeignKey(User, null=True, blank=True, on_delete=models.SET_NULL)
    updated_at = models.DateTimeField(auto_now=True)


class FollowUpLog(models.Model):
    """跟進紀錄：quote call、備註等（審計軌跡）"""
    ACTION_CHOICES = [
        ('contact', '聯繫'),
        ('quote_call', '報價通話'),
        ('note', '備註'),
        ('completed', '完成'),
    ]
    application = models.ForeignKey(Application, related_name='logs',
                                    on_delete=models.CASCADE)
    user = models.ForeignKey(User, verbose_name='記錄人', on_delete=models.CASCADE)
    action = models.CharField('動作', max_length=20, choices=ACTION_CHOICES)
    note = models.TextField('內容', blank=True)
    created_at = models.DateTimeField(auto_now_add=True)

    class Meta:
        ordering = ['-created_at']
