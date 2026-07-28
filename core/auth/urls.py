from django.urls import path
from .views import (
    UserRegistrationView, 
    VerifyEmailView, 
    ResendVerificationEmailView,
    LoginView,
    LogoutView,
    LogoutAllDevicesView,
    ForgotPasswordView,
    ResetPasswordView,
    GenerateMFAOTPView,
    VerifyMFAOTPView
)

# ==============================================================================
# AUTHENTICATION URL ROUTING
# ==============================================================================

urlpatterns = [
    # Registration & Verification
    path('register/', UserRegistrationView.as_view(), name='auth_register'),
    path('verify-email/<str:uidb64>/<str:token>/', VerifyEmailView.as_view(), name='auth_verify_email'),
    path('resend-verification/', ResendVerificationEmailView.as_view(), name='auth_resend_verification'),
    
    # Login & Sessions
    path('login/', LoginView.as_view(), name='auth_login'),
    path('logout/', LogoutView.as_view(), name='auth_logout'),
    path('logout-all/', LogoutAllDevicesView.as_view(), name='auth_logout_all'),
    
    # Password Reset
    path('password-reset/', ForgotPasswordView.as_view(), name='auth_password_reset_request'),
    path('password-reset-confirm/', ResetPasswordView.as_view(), name='auth_password_reset_confirm'),
    
    # MFA
    path('mfa/generate/', GenerateMFAOTPView.as_view(), name='auth_mfa_generate'),
    path('mfa/verify/', VerifyMFAOTPView.as_view(), name='auth_mfa_verify'),
]
