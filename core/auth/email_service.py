import logging
from django.utils.http import urlsafe_base64_encode
from django.utils.encoding import force_bytes
from django.contrib.auth.tokens import default_token_generator
from .tokens import email_verification_token

logger = logging.getLogger(__name__)

class EmailVerificationService:
    @staticmethod
    def send_verification_email(user, request=None):
        token = email_verification_token.make_token(user)
        uid = urlsafe_base64_encode(force_bytes(user.pk))
        base_url = "http://localhost:3000/verify-email" 
        verification_link = f"{base_url}/{uid}/{token}/"
        logger.info(f"\n{'='*40}\nEMAIL SERVICE MOCK\nTo: {user.email}\nLink: {verification_link}\n{'='*40}\n")
        return True

    @staticmethod
    def send_password_reset_email(user):
        token = default_token_generator.make_token(user)
        uid = urlsafe_base64_encode(force_bytes(user.pk))
        base_url = "http://localhost:3000/reset-password" 
        reset_link = f"{base_url}/{uid}/{token}/"
        logger.info(f"\n{'='*40}\nPASSWORD RESET EMAIL MOCK\nTo: {user.email}\nLink: {reset_link}\n{'='*40}\n")
        return True

    @staticmethod
    def send_mfa_otp_email(user, otp_code):
        logger.info(f"\n{'='*40}\nMFA OTP EMAIL MOCK\nTo: {user.email}\nOTP Code: {otp_code}\n{'='*40}\n")
        return True

    @staticmethod
    def send_welcome_email(user):
        logger.info(f"\n{'='*40}\nWELCOME EMAIL MOCK\nTo: {user.email}\nBody: Welcome to Publish India!\n{'='*40}\n")
        return True

    @staticmethod
    def send_new_device_login_email(user, ip_address, device_info, location="Unknown"):
        logger.info(f"\n{'='*40}\nNEW DEVICE LOGIN ALERT\nTo: {user.email}\nIP: {ip_address}\nDevice: {device_info}\n{'='*40}\n")
        return True

    @staticmethod
    def send_security_alert_email(user, reason):
        logger.info(f"\n{'='*40}\nSECURITY ALERT MOCK\nTo: {user.email}\nReason: {reason}\n{'='*40}\n")
        return True
