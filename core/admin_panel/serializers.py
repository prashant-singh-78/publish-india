from rest_framework import serializers
from django.contrib.auth import get_user_model
from core.marketplace.models import Project

User = get_user_model()

class AdminUserSerializer(serializers.ModelSerializer):
    role_name = serializers.CharField(source='role.name', read_only=True)
    class Meta:
        model = User
        fields = ['id', 'username', 'email', 'role_name', 'is_active', 'date_joined']

class AdminProjectSerializer(serializers.ModelSerializer):
    publisher_name = serializers.CharField(source='publisher.username', read_only=True)
    class Meta:
        model = Project
        fields = ['id', 'title', 'status', 'publisher_name', 'price', 'created_at']

from core.business.models import Order, WithdrawalRequest

class AdminPaymentSerializer(serializers.ModelSerializer):
    project_title = serializers.CharField(source='project.title', read_only=True)
    client_name = serializers.CharField(source='client.username', read_only=True)
    
    class Meta:
        model = Order
        fields = ['id', 'project_title', 'client_name', 'amount', 'currency', 'status', 'created_at']

class AdminWithdrawalSerializer(serializers.ModelSerializer):
    publisher_name = serializers.CharField(source='publisher.username', read_only=True)
    
    class Meta:
        model = WithdrawalRequest
        fields = ['id', 'publisher_name', 'amount', 'status', 'created_at']

