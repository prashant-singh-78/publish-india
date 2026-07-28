import secrets
import string

# ==============================================================================
# AUTHENTICATION UTILITIES
# ==============================================================================

def generate_secure_random_string(length: int = 32) -> str:
    """
    Generates a cryptographically secure random string.
    Useful for generating backup codes or temporary secrets for MFA setup.
    """
    alphabet = string.ascii_letters + string.digits
    return ''.join(secrets.choice(alphabet) for _ in range(length))


def mask_email(email: str) -> str:
    """
    Masks an email address for secure logging or display to prevent PII leaks
    in the audit logs.
    Example: john.doe@example.com -> j******e@example.com
    """
    if not email or '@' not in email:
        return email
        
    local, domain = email.split('@', 1)
    if len(local) <= 2:
        masked_local = '*' * len(local)
    else:
        masked_local = f"{local[0]}{'*' * (len(local) - 2)}{local[-1]}"
        
    return f"{masked_local}@{domain}"
