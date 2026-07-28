from django.urls import path, include
from rest_framework.routers import DefaultRouter
from .views import AdminUserViewSet, AdminPublisherViewSet, AdminProjectViewSet, AdminPaymentViewSet, AdminWithdrawalViewSet

router = DefaultRouter()
router.register(r'users', AdminUserViewSet, basename='admin-users')
router.register(r'publishers', AdminPublisherViewSet, basename='admin-publishers')
router.register(r'projects', AdminProjectViewSet, basename='admin-projects')
router.register(r'payments', AdminPaymentViewSet, basename='admin-payments')
router.register(r'withdrawals', AdminWithdrawalViewSet, basename='admin-withdrawals')

urlpatterns = [
    path('', include(router.urls)),
]
