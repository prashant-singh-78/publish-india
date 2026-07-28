from rest_framework import serializers
from .models import Wallet, WalletTransaction, WithdrawalRequest, Review, Order

class WalletTransactionSerializer(serializers.ModelSerializer):
    class Meta:
        model = WalletTransaction
        fields = ['id', 'transaction_type', 'amount', 'description', 'created_at']

class WalletSerializer(serializers.ModelSerializer):
    transactions = WalletTransactionSerializer(many=True, read_only=True)
    
    class Meta:
        model = Wallet
        fields = ['available_balance', 'pending_balance', 'total_earned', 'transactions']

class WithdrawalRequestSerializer(serializers.ModelSerializer):
    class Meta:
        model = WithdrawalRequest
        fields = ['id', 'amount', 'status', 'bank_details_snapshot', 'created_at']
        read_only_fields = ['status']

class ReviewSerializer(serializers.ModelSerializer):
    project_title = serializers.CharField(source='project.title', read_only=True)
    client_name = serializers.CharField(source='client.username', read_only=True)
    
    class Meta:
        model = Review
        fields = ['id', 'project_title', 'client_name', 'rating', 'comment', 'created_at']

class ClientOrderSerializer(serializers.ModelSerializer):
    project_title = serializers.CharField(source='project.title', read_only=True)
    publisher_name = serializers.CharField(source='project.publisher.username', read_only=True)
    project_thumbnail = serializers.CharField(source='project.media.thumbnail_key', read_only=True)
    
    class Meta:
        model = Order
        fields = [
            'id', 'project_title', 'publisher_name', 'project_thumbnail', 
            'amount', 'currency', 'status', 'created_at'
        ]

from .models import RefundRequest, Dispute

class RefundRequestSerializer(serializers.ModelSerializer):
    class Meta:
        model = RefundRequest
        fields = ['id', 'order', 'reason', 'status', 'admin_notes', 'created_at']
        read_only_fields = ['status', 'admin_notes']

class DisputeSerializer(serializers.ModelSerializer):
    class Meta:
        model = Dispute
        fields = ['id', 'order', 'reason', 'publisher_response', 'status', 'admin_decision', 'created_at']
        read_only_fields = ['status', 'admin_decision']


