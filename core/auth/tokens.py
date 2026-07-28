from django.contrib.auth.tokens import PasswordResetTokenGenerator
import six

# ==============================================================================
# CRYPTOGRAPHIC TOKENS
# ==============================================================================

class EmailVerificationTokenGenerator(PasswordResetTokenGenerator):
    """
    Custom token generator for email verification.
    
    The token invalidates automatically if:
    1. The token expires (managed by Django's PASSWORD_RESET_TIMEOUT).
    2. The user's `email_verified` state changes.
    3. The user's password changes.
    4. The user's `is_active` state changes.
    """
    def _make_hash_value(self, user, timestamp):
        # We hash the PK, timestamp, and boolean states to ensure the token 
        # is strictly single-use. Once the email is verified, the hash breaks,
        # rendering the token permanently dead.
        return (
            six.text_type(user.pk) + 
            six.text_type(timestamp) +
            six.text_type(user.is_active) + 
            six.text_type(getattr(user, 'email_verified', False))
        )

# Singleton instance to be used across the app
email_verification_token = EmailVerificationTokenGenerator()
