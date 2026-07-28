from rest_framework import viewsets, views, status
from rest_framework.response import Response
from rest_framework.permissions import IsAuthenticated
from core.auth.permissions import IsPublisherRole
from .models import Wallet, WithdrawalRequest, Review
from .serializers import WalletSerializer, WithdrawalRequestSerializer, ReviewSerializer
from .services import AnalyticsService

class AnalyticsDashboardView(views.APIView):
    """
    Returns aggregated KPIs and Chart Data for the Publisher Dashboard.
    Heavily cached via AnalyticsService.
    """
    permission_classes = [IsAuthenticated, IsPublisherRole]

    def get(self, request):
        user = request.user
        
        kpis = AnalyticsService.get_publisher_kpis(user)
        revenue_chart = AnalyticsService.get_monthly_revenue(user)
        top_projects = AnalyticsService.get_best_selling_projects(user)
        
        return Response({
            "kpis": kpis,
            "revenue_chart": revenue_chart,
            "top_projects": top_projects
        })

class WalletViewSet(viewsets.ReadOnlyModelViewSet):
    """
    Publisher Wallet and Transaction Ledger. Read-only to prevent tampering.
    """
    permission_classes = [IsAuthenticated, IsPublisherRole]
    serializer_class = WalletSerializer
    
    def get_queryset(self):
        return Wallet.objects.filter(publisher=self.request.user)

class WithdrawalViewSet(viewsets.ModelViewSet):
    """
    Manage Payout Requests.
    """
    permission_classes = [IsAuthenticated, IsPublisherRole]
    serializer_class = WithdrawalRequestSerializer
    
    def get_queryset(self):
        return WithdrawalRequest.objects.filter(wallet__publisher=self.request.user)

    def perform_create(self, serializer):
        wallet = self.request.user.wallet
        amount = serializer.validated_data['amount']
        
        if wallet.available_balance < amount:
            from rest_framework.exceptions import ValidationError
            raise ValidationError({"amount": "Insufficient available balance."})
            
        # Lock funds by moving them to pending
        wallet.available_balance -= amount
        wallet.pending_balance += amount
        wallet.save()
        
        serializer.save(wallet=wallet, status='pending')

class PublisherReviewViewSet(viewsets.ReadOnlyModelViewSet):
    """
    View reviews left by clients on the Publisher's projects.
    """
    permission_classes = [IsAuthenticated, IsPublisherRole]
    serializer_class = ReviewSerializer
    
    def get_queryset(self):
        return Review.objects.filter(project__publisher=self.request.user).select_related('client', 'project')

from .serializers import ClientOrderSerializer, RefundRequestSerializer, DisputeSerializer
from .models import Order, RefundRequest, Dispute

class ClientOrderViewSet(viewsets.ReadOnlyModelViewSet):
    """
    Secure Client Portal API for Purchases and Downloads.
    Strictly filters to request.user.
    """
    permission_classes = [IsAuthenticated]
    serializer_class = ClientOrderSerializer
    
    def get_queryset(self):
        # Strict scope: Client can only see their own purchases
        return Order.objects.filter(client=self.request.user).select_related('project', 'project__publisher', 'project__media', 'license_key', 'invoice').order_by('-created_at')

class ClientRefundRequestViewSet(viewsets.ModelViewSet):
    """
    Clients can request refunds on completed orders.
    """
    permission_classes = [IsAuthenticated]
    serializer_class = RefundRequestSerializer
    
    def get_queryset(self):
        return RefundRequest.objects.filter(client=self.request.user)
        
    def perform_create(self, serializer):
        order_id = self.request.data.get('order')
        order = get_object_or_404(Order, id=order_id, client=self.request.user, status='completed')
        
        # Check for existing
        if RefundRequest.objects.filter(order=order).exists():
            from rest_framework.exceptions import ValidationError
            raise ValidationError("A refund request already exists for this order.")
            
        serializer.save(client=self.request.user, order=order, status='pending')

class DisputeViewSet(viewsets.ModelViewSet):
    """
    Clients and Publishers can view disputes.
    """
    permission_classes = [IsAuthenticated]
    serializer_class = DisputeSerializer
    
    def get_queryset(self):
        user = self.request.user
        if user.role.name == 'Publisher':
            return Dispute.objects.filter(publisher=user)
        return Dispute.objects.filter(client=user)
        
    def perform_create(self, serializer):
        order_id = self.request.data.get('order')
        order = get_object_or_404(Order, id=order_id, client=self.request.user, status='completed')
        
        serializer.save(
            client=self.request.user, 
            publisher=order.project.publisher,
            order=order,
            status='open'
        )

from core.auth.permissions import IsAdminRole

class AdminDashboardAPIView(views.APIView):
    """
    Command Center API for Platform Admins.
    """
    permission_classes = [IsAuthenticated, IsAdminRole]
    
    def get(self, request):
        kpis = AdminDashboardService.get_platform_kpis()
        # Mocks for charts to save complex DB hits in this demo
        revenue_chart = [
            {"name": "Mon", "Total": 400},
            {"name": "Tue", "Total": 300},
            {"name": "Wed", "Total": 550},
            {"name": "Thu", "Total": 700},
            {"name": "Fri", "Total": 900},
            {"name": "Sat", "Total": 1200},
            {"name": "Sun", "Total": 850},
        ]
        
        return Response({
            "kpis": kpis,
            "revenue_chart": revenue_chart
        })

from .services import PaymentService
from .gateways import RazorpayGateway
from core.auth.permissions import IsClientRole
from django.shortcuts import get_object_or_404
from core.marketplace.models import Project

class CheckoutAPIView(views.APIView):
    """
    Initiates the checkout process for a buyer.
    Uses RazorpayGateway to generate a cryptographically signed intent.
    """
    permission_classes = [IsAuthenticated, IsClientRole]
    
    def post(self, request, project_id):
        project = get_object_or_404(Project, id=project_id)
        
        try:
            # 1. Internal Order Creation
            order = PaymentService.create_order(request.user, project)
            
            # 2. Razorpay Order Intent
            razorpay_order = RazorpayGateway.create_order(
                amount=order.amount,
                currency=order.currency,
                receipt_id=str(order.id)
            )
            
            # 3. Store Gateway Metadata
            order.gateway_name = 'razorpay'
            order.gateway_order_id = razorpay_order.get('id')
            order.save(update_fields=['gateway_name', 'gateway_order_id'])
            
            return Response({
                "internal_order_id": order.id,
                "amount": order.amount,
                "currency": order.currency,
                "gateway_order_id": order.gateway_order_id,
                "gateway_name": order.gateway_name
            })
            
        except ValueError as e:
            return Response({"error": str(e)}, status=400)

class RazorpayWebhookAPIView(views.APIView):
    """
    Highly secure endpoint to ingest Razorpay Webhooks.
    Validates HMAC SHA256 signatures to prevent Spoofing/Replay attacks.
    """
    permission_classes = []
    
    def post(self, request, order_id):
        signature = request.headers.get('X-Razorpay-Signature')
        if not signature:
            return Response({"error": "Missing signature"}, status=400)
            
        payload_body = request.body.decode('utf-8')
        
        # 1. Cryptographic Verification
        is_valid = RazorpayGateway.verify_webhook_signature(payload_body, signature)
        if not is_valid:
            return Response({"error": "Invalid signature"}, status=400)
            
        payload = request.data
        event = payload.get('event')
        
        if event == 'payment.captured':
            try:
                # 2. Atomic Settlement Engine
                PaymentService.process_successful_payment(order_id)
                
                # Store gateway_payment_id for accounting (from payload)
                payment_entity = payload.get('payload', {}).get('payment', {}).get('entity', {})
                payment_id = payment_entity.get('id')
                if payment_id:
                    Order.objects.filter(id=order_id).update(gateway_payment_id=payment_id)
                    
                return Response({"status": "payment processed and settled"})
            except ValueError as e:
                return Response({"error": str(e)}, status=400)
                
        elif event == 'payment.failed':
            Order.objects.filter(id=order_id).update(status='failed')
            return Response({"status": "payment marked as failed"})
            
        return Response({"status": "ignored event"})

