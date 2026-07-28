from django.db.models import Sum, Count, Avg
from django.db.models.functions import TruncMonth
from django.core.cache import cache
from .models import Order, Review, Wallet
from core.marketplace.models import Project

class AnalyticsService:
    """
    Handles optimized data aggregations for the Publisher Dashboard.
    Heavily utilizes Django Cache to ensure fast loading times.
    """
    
    @staticmethod
    def get_publisher_kpis(user):
        cache_key = f"publisher_kpis_{user.id}"
        cached_data = cache.get(cache_key)
        if cached_data:
            return cached_data

        total_sales = Order.objects.filter(project__publisher=user, status='completed').count()
        
        revenue_data = Order.objects.filter(project__publisher=user, status='completed').aggregate(
            total=Sum('publisher_earnings')
        )
        total_revenue = revenue_data['total'] or 0

        avg_rating_data = Review.objects.filter(project__publisher=user).aggregate(
            avg=Avg('rating')
        )
        avg_rating = avg_rating_data['avg'] or 0
        
        total_projects = Project.objects.filter(publisher=user).count()

        data = {
            "total_sales": total_sales,
            "total_revenue": float(total_revenue),
            "average_rating": round(avg_rating, 1),
            "total_projects": total_projects
        }
        
        cache.set(cache_key, data, timeout=900) # Cache for 15 mins
        return data

    @staticmethod
    def get_monthly_revenue(user):
        """Generates time-series data for the Recharts frontend."""
        cache_key = f"monthly_revenue_{user.id}"
        cached_data = cache.get(cache_key)
        if cached_data:
            return cached_data

        sales = Order.objects.filter(project__publisher=user, status='completed') \
            .annotate(month=TruncMonth('created_at')) \
            .values('month') \
            .annotate(revenue=Sum('publisher_earnings')) \
            .order_by('month')

        # Format for Recharts: [{name: 'Jan', Total: 4000}, ...]
        data = [{"name": s['month'].strftime('%b'), "Total": float(s['revenue'])} for s in sales]
        
        cache.set(cache_key, data, timeout=3600) # 1 hour cache
        return data

    @staticmethod
    def get_best_selling_projects(user):
        """Optimized query using select_related/annotate for top projects."""
        projects = Project.objects.filter(publisher=user) \
            .annotate(sales_count=Count('orders')) \
            .annotate(revenue=Sum('orders__publisher_earnings')) \
            .order_by('-sales_count')[:5]
            
        return [
            {
                "id": p.id,
                "title": p.title,
                "sales": p.sales_count,
                "revenue": float(p.revenue or 0),
                "status": p.status
            }
            for p in projects
        ]

from django.contrib.auth import get_user_model
User = get_user_model()

class AdminDashboardService:
    """
    Handles optimized data aggregations for the Admin Dashboard.
    Heavily cached to prevent DDOSing the DB on high traffic.
    """
    @staticmethod
    def get_platform_kpis():
        cache_key = "admin_platform_kpis"
        cached = cache.get(cache_key)
        if cached:
            return cached
            
        users = User.objects.aggregate(
            total=Count('id'),
            publishers=Count('id', filter=models.Q(role__name='Publisher')),
            clients=Count('id', filter=models.Q(role__name='Client'))
        )
        
        projects = Project.objects.aggregate(
            total=Count('id'),
            published=Count('id', filter=models.Q(status='published')),
            pending=Count('id', filter=models.Q(status='pending_review')),
            drafts=Count('id', filter=models.Q(status='draft'))
        )
        
        financials = Order.objects.filter(status='completed').aggregate(
            total_orders=Count('id'),
            total_revenue=Sum('amount'),
            platform_commission=Sum('platform_fee')
        )
        
        data = {
            "users": users,
            "projects": projects,
            "financials": financials
        }
        
        cache.set(cache_key, data, timeout=900) # 15 minutes
        return data

from django.db import transaction
from .models import WalletTransaction
from decimal import Decimal

class PaymentService:
    """
    Handles complete payment lifecycle and wallet settlements.
    Built to eventually integrate with Stripe/Razorpay webhooks.
    """
    PLATFORM_COMMISSION_RATE = Decimal('0.10') # 10%
    
    @staticmethod
    def create_order(client, project):
        if project.status != 'published':
            raise ValueError("Cannot purchase an unpublished project.")
            
        if Order.objects.filter(client=client, project=project, status='completed').exists():
            raise ValueError("You already own this project.")
            
        amount = project.price
        platform_fee = amount * PaymentService.PLATFORM_COMMISSION_RATE
        publisher_earnings = amount - platform_fee
        
        order = Order.objects.create(
            project=project,
            client=client,
            amount=amount,
            platform_fee=platform_fee,
            publisher_earnings=publisher_earnings,
            status='pending'
        )
        return order
        
    @staticmethod
    @transaction.atomic
    def process_successful_payment(order_id):
        try:
            order = Order.objects.select_for_update().get(id=order_id)
        except Order.DoesNotExist:
            raise ValueError("Order not found.")
            
        if order.status == 'completed':
            return order # Idempotency check
            
        # 1. Update Order Status
        order.status = 'completed'
        order.save()
        
        # 2. Credit Publisher's Wallet
        wallet, created = Wallet.objects.get_or_create(publisher=order.project.publisher)
        wallet.available_balance += order.publisher_earnings
        wallet.total_earned += order.publisher_earnings
        wallet.save()
        
        # 3. Create Audit Trail
        WalletTransaction.objects.create(
            wallet=wallet,
            order=order,
            transaction_type='credit',
            amount=order.publisher_earnings,
            description=f"Sales credit for project: {order.project.title}"
        )
        
        # 4. Generate Invoice & License
        InvoiceService.generate_invoice(order)
        LicenseService.generate_license(order)
        
        return order


from .models import Invoice, LicenseKey, RefundRequest
import secrets
from datetime import datetime

class InvoiceService:
    @staticmethod
    def generate_invoice(order):
        if hasattr(order, 'invoice'):
            return order.invoice
            
        tax_amount = Decimal('0.00') # Future ready
        total = order.amount + tax_amount
        
        invoice_number = f"INV-{order.id.hex[:8].upper()}-{datetime.now().strftime('%Y%m%d')}"
        
        invoice = Invoice.objects.create(
            order=order,
            invoice_number=invoice_number,
            subtotal=order.amount,
            tax_amount=tax_amount,
            total=total,
            pdf_url=f"https://mock-cdn.com/invoices/{invoice_number}.pdf"
        )
        return invoice

class LicenseService:
    @staticmethod
    def generate_license(order):
        if hasattr(order, 'license_key'):
            return order.license_key
            
        # Generate a secure cryptographic license key
        raw_key = secrets.token_urlsafe(32)
        key_signature = f"LIC-{order.project.id.hex[:6].upper()}-{raw_key}"
        
        license_key = LicenseKey.objects.create(
            order=order,
            key=key_signature,
            is_active=True
        )
        return license_key

class RefundService:
    @staticmethod
    @transaction.atomic
    def process_refund(refund_request):
        try:
            refund = RefundRequest.objects.select_for_update().get(id=refund_request.id)
        except RefundRequest.DoesNotExist:
            raise ValueError("Refund request not found.")
            
        if refund.status != 'pending':
            raise ValueError("Refund is already processed.")
            
        order = refund.order
        if order.status == 'refunded':
            return refund
            
        wallet = order.project.publisher.wallet
        
        # Check if Publisher has enough funds
        if wallet.available_balance >= order.publisher_earnings:
            wallet.available_balance -= order.publisher_earnings
        elif wallet.pending_balance >= order.publisher_earnings:
            wallet.pending_balance -= order.publisher_earnings
        else:
            raise ValueError("Publisher does not have sufficient funds to cover this refund.")
            
        wallet.total_earned -= order.publisher_earnings
        wallet.save()
        
        # Mark Order and Refund as processed
        order.status = 'refunded'
        order.save()
        
        refund.status = 'approved'
        refund.save()
        
        # Revoke License
        if hasattr(order, 'license_key'):
            order.license_key.is_active = False
            order.license_key.save()
        
        # Create Debit Audit Trail
        WalletTransaction.objects.create(
            wallet=wallet,
            order=order,
            transaction_type='refund',
            amount=order.publisher_earnings,
            description=f"Refund deduction for project: {order.project.title}"
        )
        
        return refund


