import logging
import random
from datetime import timedelta
from django.contrib.auth import authenticate
from django.contrib.auth.hashers import make_password, check_password
from rest_framework_simplejwt.tokens import RefreshToken
from rest_framework.exceptions import AuthenticationFailed
from django.utils.timezone import now
from .models import UserSession, PasswordHistory, OTPToken, AuthenticationLog
from .email_service import EmailVerificationService

logger = logging.getLogger(__name__)

class AuthenticationService:
    
    @staticmethod
    def process_login(request, email, password, remember_me=False):
        ip_address = request.META.get('REMOTE_ADDR')
        device_info = request.META.get('HTTP_USER_AGENT', '')[:255]
        
        from django.contrib.auth import get_user_model
        User = get_user_model()
        
        # Try to find the user by email first to get their username
        user_obj = User.objects.filter(email=email).first()
        if user_obj:
            user = authenticate(request, username=user_obj.username, password=password)
        else:
            # Also try to authenticate assuming the username IS the email (some custom user setups do this)
            user = authenticate(request, username=email, password=password)

        if not user:
            failed_user = User.objects.filter(email=email).first()
                
            AuthenticationLog.objects.create(
                user=failed_user,
                email_attempted=email,
                action='failed_login',
                ip_address=ip_address,
                device_info=device_info,
                status='Failed'
            )
            
            # Basic suspicious logic: If user exists and fails 5 times, send alert
            if failed_user:
                recent_failures = AuthenticationLog.objects.filter(
                    user=failed_user, action='failed_login', created_at__gte=now()-timedelta(minutes=15)
                ).count()
                if recent_failures >= 5:
                    EmailVerificationService.send_security_alert_email(failed_user, "Multiple failed login attempts detected.")
                    
            raise AuthenticationFailed("Invalid email or password.")
            
        if getattr(user, 'is_active', True) is False:
            raise AuthenticationFailed("This account has been disabled.")
            
        # Bypass email verification for superusers. For normal users, check if the attribute exists and is False.
        if not getattr(user, 'is_superuser', False):
            if hasattr(user, 'email_verified') and not getattr(user, 'email_verified', True):
                raise AuthenticationFailed("Please verify your email address before logging in.")
            
        # New Device Detection
        six_months_ago = now() - timedelta(days=180)
        device_seen = AuthenticationLog.objects.filter(
            user=user, 
            action='login',
            ip_address=ip_address,
            device_info=device_info,
            created_at__gte=six_months_ago
        ).exists()
        
        if not device_seen:
            EmailVerificationService.send_new_device_login_email(user, ip_address, device_info)

        user.last_login = now()
        user.save(update_fields=['last_login'])
        
        AuthenticationLog.objects.create(
            user=user,
            email_attempted=email,
            action='login',
            ip_address=ip_address,
            device_info=device_info,
            status='Success'
        )
        
        refresh = RefreshToken.for_user(user)
        UserSession.objects.create(
            user=user,
            refresh_token_jti=refresh['jti'],
            ip_address=ip_address,
            device_info=device_info,
            expires_at=now() + refresh.lifetime
        )
        
        user_group = user.groups.first()
        role_name = user_group.name if user_group else 'Client'
        if user.is_superuser:
            role_name = 'Admin'

        return {
            'refresh': str(refresh),
            'access': str(refresh.access_token),
            'user': {
                'id': str(user.id),
                'email': user.email,
                'full_name': getattr(user, 'first_name', ''), # Use first_name since we mapped it
                'is_staff': getattr(user, 'is_staff', False),
                'is_superuser': getattr(user, 'is_superuser', False),
                'role': {
                    'name': role_name
                }
            }
        }

    @staticmethod
    def process_logout(refresh_token_str, request=None):
        try:
            token = RefreshToken(refresh_token_str)
            token.blacklist()
            UserSession.objects.filter(refresh_token_jti=token['jti']).update(is_active=False)
            
            if request and request.user.is_authenticated:
                AuthenticationLog.objects.create(
                    user=request.user,
                    email_attempted=request.user.email,
                    action='logout',
                    ip_address=request.META.get('REMOTE_ADDR'),
                    device_info=request.META.get('HTTP_USER_AGENT', '')[:255],
                    status='Success'
                )
            return True
        except Exception as e:
            logger.error(f"Logout failed: {str(e)}")
            return False

    @staticmethod
    def logout_all_devices(user, request=None):
        UserSession.objects.filter(user=user, is_active=True).update(is_active=False)
        
        if request:
            AuthenticationLog.objects.create(
                user=user,
                email_attempted=user.email,
                action='logout',
                ip_address=request.META.get('REMOTE_ADDR'),
                device_info=request.META.get('HTTP_USER_AGENT', '')[:255],
                status='Success (Global)'
            )
        return True

    @staticmethod
    def process_password_reset(user, new_password, request=None):
        history = PasswordHistory.objects.filter(user=user).order_by('-created_at')[:3]
        for past_pass in history:
            if check_password(new_password, past_pass.hashed_password):
                raise ValueError("For security reasons, you cannot reuse any of your last 3 passwords.")
                
        user.set_password(new_password)
        user.save()
        
        PasswordHistory.objects.create(
            user=user,
            hashed_password=make_password(new_password)
        )
        
        AuthenticationService.logout_all_devices(user, request)
        
        if request:
            AuthenticationLog.objects.create(
                user=user,
                email_attempted=user.email,
                action='password_reset',
                ip_address=request.META.get('REMOTE_ADDR'),
                device_info=request.META.get('HTTP_USER_AGENT', '')[:255],
                status='Success'
            )
        return True

    @staticmethod
    def generate_mfa_otp(user, request=None):
        OTPToken.objects.filter(user=user, is_used=False).update(is_used=True)
        raw_code = str(random.randint(100000, 999999))
        hashed_code = make_password(raw_code)
        
        OTPToken.objects.create(
            user=user,
            otp_code=hashed_code,
            expires_at=now() + timedelta(minutes=10)
        )
        
        if request:
            AuthenticationLog.objects.create(
                user=user,
                action='mfa_setup',
                ip_address=request.META.get('REMOTE_ADDR'),
                device_info=request.META.get('HTTP_USER_AGENT', '')[:255],
                status='Pending'
            )
        return raw_code
        
    @staticmethod
    def verify_mfa_otp(user, code: str, request=None) -> bool:
        otp_record = OTPToken.objects.filter(
            user=user,
            is_used=False,
            expires_at__gt=now()
        ).order_by('-created_at').first()
        
        if not otp_record:
            return False
            
        if check_password(code, otp_record.otp_code):
            otp_record.is_used = True
            otp_record.save()
            
            if request:
                AuthenticationLog.objects.create(
                    user=user,
                    action='mfa_verified',
                    ip_address=request.META.get('REMOTE_ADDR'),
                    device_info=request.META.get('HTTP_USER_AGENT', '')[:255],
                    status='Success'
                )
            return True
            
        return False
