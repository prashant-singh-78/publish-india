from django.urls import path, include
from rest_framework.routers import DefaultRouter
from .views import AnalyticsDashboardView, WalletViewSet, WithdrawalViewSet, PublisherReviewViewSet, ClientOrderViewSet, AdminDashboardAPIView, CheckoutAPIView, RazorpayWebhookAPIView, ClientRefundRequestViewSet, DisputeViewSet

router = DefaultRouter()
router.register(r'publisher/wallet', WalletViewSet, basename='publisher-wallet')
router.register(r'publisher/withdrawals', WithdrawalViewSet, basename='publisher-withdrawals')
router.register(r'publisher/reviews', PublisherReviewViewSet, basename='publisher-reviews')
router.register(r'client/orders', ClientOrderViewSet, basename='client-orders')
router.register(r'client/refunds', ClientRefundRequestViewSet, basename='client-refunds')
router.register(r'disputes', DisputeViewSet, basename='disputes')

urlpatterns = [
    path('publisher/analytics/', AnalyticsDashboardView.as_view(), name='publisher-analytics'),
    path('admin/analytics/', AdminDashboardAPIView.as_view(), name='admin-analytics'),
    path('client/checkout/<uuid:project_id>/', CheckoutAPIView.as_view(), name='client-checkout'),
    path('webhooks/razorpay/<uuid:order_id>/', RazorpayWebhookAPIView.as_view(), name='razorpay-webhook'),
    path('', include(router.urls)),
]
