from rest_framework import serializers
from django.contrib.auth.models import User
from .models import Application, ApplicationDetail, FollowUpLog

class UserSerializer(serializers.ModelSerializer):
    class Meta:
        model = User
        fields = ['id', 'username', 'first_name']

class ApplicationCreateSerializer(serializers.ModelSerializer):
    """公開申請表：只收客人填的欄位"""
    class Meta:
        model = Application
        fields = ['salutation', 'phone', 'whatsapp', 'email', 'company',
                  'district', 'square_feet', 'remark']

class ApplicationDetailSerializer(serializers.ModelSerializer):
    updated_by_name = serializers.CharField(source='updated_by.username',
                                            read_only=True, default='')
    class Meta:
        model = ApplicationDetail
        fields = ['id', 'detailed_address', 'cleaning_scope', 'access_info',
                  'internal_notes', 'updated_by_name', 'updated_at']
        read_only_fields = ['updated_at']

class FollowUpLogSerializer(serializers.ModelSerializer):
    user_name = serializers.CharField(source='user.username', read_only=True)
    action_display = serializers.CharField(source='get_action_display', read_only=True)
    class Meta:
        model = FollowUpLog
        fields = ['id', 'action', 'action_display', 'note', 'user_name', 'created_at']

class ApplicationSerializer(serializers.ModelSerializer):
    status_display = serializers.CharField(source='get_status_display', read_only=True)
    payment_status_display = serializers.CharField(source='get_payment_status_display',
                                                   read_only=True, default='')
    assigned_to_name = serializers.CharField(source='assigned_to.username',
                                             read_only=True, default=None)
    detail = ApplicationDetailSerializer(read_only=True)
    logs = FollowUpLogSerializer(many=True, read_only=True)

    class Meta:
        model = Application
        fields = ['id', 'salutation', 'phone', 'whatsapp', 'email', 'company',
                  'district', 'square_feet', 'remark', 'service_type',
                  'status', 'status_display',
                  'payment_status', 'payment_status_display',
                  'contacted_at', 'completed_at',
                  'assigned_to', 'assigned_to_name',
                  'detail', 'logs', 'created_at', 'updated_at']
