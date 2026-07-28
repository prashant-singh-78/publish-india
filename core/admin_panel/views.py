from rest_framework import viewsets, status
from rest_framework.decorators import action
from rest_framework.response import Response
from rest_framework.permissions import IsAuthenticated
from core.auth.permissions import IsAdminRole
from django.contrib.auth import get_user_model
from core.marketplace.models import Project
from .models import AdminAuditLog
import uuid

User = get_user_model()

class AdminBaseViewSet(viewsets.ModelViewSet):
    """
    Base ViewSet for Admin operations that automatically handles permissions
    and provides a helper for writing audit logs.
    """
    permission_classes = [IsAuthenticated, IsAdminRole]

    def log_action(self, action_type, target_id, target_type, details=""):
        # Helper to get IP
        x_forwarded_for = self.request.META.get('HTTP_X_FORWARDED_FOR')
        if x_forwarded_for:
            ip = x_forwarded_for.split(',')[0]
        else:
            ip = self.request.META.get('REMOTE_ADDR')

        AdminAuditLog.objects.create(
            admin_user=self.request.user,
            action=action_type,
            target_id=str(target_id),
            target_type=target_type,
            ip_address=ip,
            details=details
        )


from .serializers import AdminUserSerializer, AdminProjectSerializer

class AdminUserViewSet(AdminBaseViewSet):
    """
    Admin Management for Users.
    """
    queryset = User.objects.all().order_by('-date_joined')
    serializer_class = AdminUserSerializer
    
    @action(detail=True, methods=['post'])
    def suspend(self, request, pk=None):
        user = self.get_object()
        user.is_active = False
        user.save()
        self.log_action('SUSPEND_USER', user.id, 'User')
        return Response({"status": "suspended"})

    @action(detail=True, methods=['post'])
    def activate(self, request, pk=None):
        user = self.get_object()
        user.is_active = True
        user.save()
        self.log_action('ACTIVATE_USER', user.id, 'User')
        return Response({"status": "activated"})

    @action(detail=True, methods=['post'])
    def reset_password(self, request, pk=None):
        user = self.get_object()
        # Mock password reset logic
        self.log_action('RESET_PASSWORD', user.id, 'User')
        return Response({"status": "password reset email sent"})


class AdminPublisherViewSet(AdminBaseViewSet):
    """
    Admin Management for Publishers.
    """
    def get_queryset(self):
        return User.objects.filter(role__name='Publisher').order_by('-date_joined')

    @action(detail=True, methods=['post'])
    def verify(self, request, pk=None):
        pub = self.get_object()
        # Mock verification flag
        self.log_action('VERIFY_PUBLISHER', pub.id, 'Publisher')
        return Response({"status": "verified"})

    @action(detail=True, methods=['post'])
    def ban(self, request, pk=None):
        pub = self.get_object()
        pub.is_active = False
        pub.save()
        self.log_action('BAN_PUBLISHER', pub.id, 'Publisher')
        return Response({"status": "banned"})


class AdminProjectViewSet(AdminBaseViewSet):
    """
    Admin Management for Projects including Bulk Actions.
    """
    queryset = Project.objects.all().order_by('-created_at')
    serializer_class = AdminProjectSerializer

    @action(detail=True, methods=['post'])
    def approve(self, request, pk=None):
        project = self.get_object()
        project.status = 'published'
        project.save()
        self.log_action('APPROVE_PROJECT', project.id, 'Project')
        return Response({"status": "approved"})

    @action(detail=True, methods=['post'])
    def reject(self, request, pk=None):
        project = self.get_object()
        project.status = 'rejected'
        project.save()
        self.log_action('REJECT_PROJECT', project.id, 'Project', details=request.data.get('reason', ''))
        return Response({"status": "rejected"})

    @action(detail=False, methods=['post'])
    def bulk_approve(self, request):
        ids = request.data.get('ids', [])
        Project.objects.filter(id__in=ids).update(status='published')
        
        # Log each for audit trailing
        for pid in ids:
            self.log_action('APPROVE_PROJECT', pid, 'Project', details='Bulk Approved')
            
        return Response({"status": f"approved {len(ids)} projects"})

    @action(detail=False, methods=['post'])
    def bulk_reject(self, request):
        ids = request.data.get('ids', [])
        Project.objects.filter(id__in=ids).update(status='rejected')
        
        for pid in ids:
            self.log_action('REJECT_PROJECT', pid, 'Project', details='Bulk Rejected')
            
        return Response({"status": f"rejected {len(ids)} projects"})


from core.business.models import Order, WithdrawalRequest
from .serializers import AdminPaymentSerializer, AdminWithdrawalSerializer

class AdminPaymentViewSet(AdminBaseViewSet):
    """
    Admin Management for all platform payments/orders.
    """
    queryset = Order.objects.all().order_by('-created_at')
    serializer_class = AdminPaymentSerializer


class AdminWithdrawalViewSet(AdminBaseViewSet):
    """
    Admin Management for Publisher Withdrawals.
    """
    queryset = WithdrawalRequest.objects.all().order_by('-created_at')
    serializer_class = AdminWithdrawalSerializer

    @action(detail=True, methods=['post'])
    def approve(self, request, pk=None):
        withdrawal = self.get_object()
        if withdrawal.status != 'pending':
            return Response({"error": "Already processed"}, status=400)
            
        withdrawal.status = 'completed'
        withdrawal.save()
        
        # Deduct from pending balance
        wallet = withdrawal.publisher.wallet
        wallet.pending_balance -= withdrawal.amount
        wallet.save()
        
        self.log_action('APPROVE_WITHDRAWAL', withdrawal.id, 'WithdrawalRequest', details=request.data.get('notes', ''))
        return Response({"status": "approved"})

    @action(detail=True, methods=['post'])
    def reject(self, request, pk=None):
        withdrawal = self.get_object()
        if withdrawal.status != 'pending':
            return Response({"error": "Already processed"}, status=400)
            
        withdrawal.status = 'rejected'
        withdrawal.save()
        
        # Return to available balance
        wallet = withdrawal.publisher.wallet
        wallet.pending_balance -= withdrawal.amount
        wallet.available_balance += withdrawal.amount
        wallet.save()
        
        self.log_action('REJECT_WITHDRAWAL', withdrawal.id, 'WithdrawalRequest', details=request.data.get('notes', ''))
        return Response({"status": "rejected"})


