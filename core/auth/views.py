from rest_framework import status
from rest_framework.response import Response
from rest_framework.views import APIView
from rest_framework.permissions import AllowAny, IsAuthenticated
from rest_framework.throttling import AnonRateThrottle
from django.contrib.auth import get_user_model
from django.utils.http import urlsafe_base64_decode
from django.utils.encoding import force_str

from .serializers import (
    UserRegistrationSerializer, 
    ResendVerificationEmailSerializer,
    LoginSerializer,
    LogoutSerializer,
    ForgotPasswordSerializer,
    ResetPasswordSerializer,
    VerifyOTPSerializer
)
from .tokens import email_verification_token
from .email_service import EmailVerificationService
from .services import AuthenticationService
from .throttling import LoginAttemptThrottle, PasswordResetThrottle, OTPRequestThrottle
from .models import AuthenticationLog
from django.contrib.auth.tokens import default_token_generator

User = get_user_model()

class RegistrationRateThrottle(AnonRateThrottle):
    rate = '5/hour'

class ResendEmailRateThrottle(AnonRateThrottle):
    rate = '3/hour'

class UserRegistrationView(APIView):
    permission_classes = [AllowAny]
    throttle_classes = [RegistrationRateThrottle]

    def post(self, request):
        serializer = UserRegistrationSerializer(data=request.data)
        if serializer.is_valid():
            user = serializer.save()
            EmailVerificationService.send_verification_email(user, request)
            
            AuthenticationLog.objects.create(
                user=user,
                email_attempted=user.email,
                action='signup',
                ip_address=request.META.get('REMOTE_ADDR'),
                device_info=request.META.get('HTTP_USER_AGENT', '')[:255],
                status='Success'
            )
            
            return Response({"message": "Registration successful. Check your email to verify your account."}, status=status.HTTP_201_CREATED)
            
        return Response(serializer.errors, status=status.HTTP_400_BAD_REQUEST)


class VerifyEmailView(APIView):
    permission_classes = [AllowAny]

    def get(self, request, uidb64, token):
        try:
            uid = force_str(urlsafe_base64_decode(uidb64))
            user = User.objects.get(pk=uid)
        except (TypeError, ValueError, OverflowError, User.DoesNotExist):
            user = None

        if user is not None and email_verification_token.check_token(user, token):
            user.email_verified = True
            user.save()
            
            EmailVerificationService.send_welcome_email(user)
            AuthenticationLog.objects.create(
                user=user,
                email_attempted=user.email,
                action='email_verified',
                ip_address=request.META.get('REMOTE_ADDR'),
                device_info=request.META.get('HTTP_USER_AGENT', '')[:255],
                status='Success'
            )
            return Response({"message": "Email verified. You may now login."}, status=status.HTTP_200_OK)
        else:
            return Response({"error": "Verification link invalid or expired."}, status=status.HTTP_400_BAD_REQUEST)


class ResendVerificationEmailView(APIView):
    permission_classes = [AllowAny]
    throttle_classes = [ResendEmailRateThrottle]

    def post(self, request):
        serializer = ResendVerificationEmailSerializer(data=request.data)
        if serializer.is_valid():
            user = serializer.validated_data['email']
            EmailVerificationService.send_verification_email(user, request)
        return Response({"message": "If registered and unverified, a new link has been sent."}, status=status.HTTP_200_OK)


class LoginView(APIView):
    permission_classes = [AllowAny]
    throttle_classes = [LoginAttemptThrottle]

    def post(self, request):
        serializer = LoginSerializer(data=request.data)
        if serializer.is_valid():
            email = serializer.validated_data['email']
            password = serializer.validated_data['password']
            remember_me = serializer.validated_data.get('remember_me', False)
            
            token_data = AuthenticationService.process_login(request, email, password, remember_me)
            return Response(token_data, status=status.HTTP_200_OK)
            
        return Response(serializer.errors, status=status.HTTP_400_BAD_REQUEST)


class LogoutView(APIView):
    permission_classes = [IsAuthenticated]

    def post(self, request):
        serializer = LogoutSerializer(data=request.data)
        if serializer.is_valid():
            refresh_token = serializer.validated_data['refresh_token']
            if AuthenticationService.process_logout(refresh_token, request):
                return Response({"message": "Successfully logged out."}, status=status.HTTP_205_RESET_CONTENT)
            return Response({"error": "Invalid token."}, status=status.HTTP_400_BAD_REQUEST)
        return Response(serializer.errors, status=status.HTTP_400_BAD_REQUEST)


class LogoutAllDevicesView(APIView):
    permission_classes = [IsAuthenticated]

    def post(self, request):
        AuthenticationService.logout_all_devices(request.user, request)
        return Response({"message": "Logged out globally."}, status=status.HTTP_205_RESET_CONTENT)

class ForgotPasswordView(APIView):
    permission_classes = [AllowAny]
    throttle_classes = [PasswordResetThrottle]

    def post(self, request):
        serializer = ForgotPasswordSerializer(data=request.data)
        if serializer.is_valid():
            email = serializer.validated_data['email']
            try:
                user = User.objects.get(email=email)
                if user.is_active:
                    EmailVerificationService.send_password_reset_email(user)
            except User.DoesNotExist:
                pass 
            return Response({"message": "If registered, a reset link has been sent."}, status=status.HTTP_200_OK)
        return Response(serializer.errors, status=status.HTTP_400_BAD_REQUEST)

class ResetPasswordView(APIView):
    permission_classes = [AllowAny]
    throttle_classes = [PasswordResetThrottle]

    def post(self, request):
        serializer = ResetPasswordSerializer(data=request.data)
        if serializer.is_valid():
            try:
                uid = force_str(urlsafe_base64_decode(serializer.validated_data['uidb64']))
                user = User.objects.get(pk=uid)
            except (TypeError, ValueError, OverflowError, User.DoesNotExist):
                return Response({"error": "Invalid reset link."}, status=status.HTTP_400_BAD_REQUEST)

            token = serializer.validated_data['token']
            if not default_token_generator.check_token(user, token):
                return Response({"error": "Reset link invalid or expired."}, status=status.HTTP_400_BAD_REQUEST)

            try:
                AuthenticationService.process_password_reset(user, serializer.validated_data['new_password'], request)
                return Response({"message": "Password successfully reset."}, status=status.HTTP_200_OK)
            except ValueError as e:
                return Response({"error": str(e)}, status=status.HTTP_400_BAD_REQUEST)

        return Response(serializer.errors, status=status.HTTP_400_BAD_REQUEST)

class GenerateMFAOTPView(APIView):
    permission_classes = [AllowAny]
    throttle_classes = [OTPRequestThrottle]

    def post(self, request):
        user_id = request.data.get('user_id')
        try:
            user = User.objects.get(pk=user_id)
            raw_code = AuthenticationService.generate_mfa_otp(user, request)
            EmailVerificationService.send_mfa_otp_email(user, raw_code)
            return Response({"message": "OTP sent."}, status=status.HTTP_200_OK)
        except (User.DoesNotExist, ValueError):
            return Response({"error": "Invalid user."}, status=status.HTTP_400_BAD_REQUEST)

class VerifyMFAOTPView(APIView):
    permission_classes = [AllowAny]
    throttle_classes = [OTPRequestThrottle]

    def post(self, request):
        serializer = VerifyOTPSerializer(data=request.data)
        if serializer.is_valid():
            try:
                user = User.objects.get(pk=serializer.validated_data['user_id'])
                if AuthenticationService.verify_mfa_otp(user, serializer.validated_data['otp_code'], request):
                    return Response({"message": "MFA Verified."}, status=status.HTTP_200_OK)
                return Response({"error": "Invalid or expired OTP."}, status=status.HTTP_400_BAD_REQUEST)
            except User.DoesNotExist:
                return Response({"error": "Invalid user."}, status=status.HTTP_400_BAD_REQUEST)
        return Response(serializer.errors, status=status.HTTP_400_BAD_REQUEST)
