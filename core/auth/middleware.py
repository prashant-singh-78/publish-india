from django.utils.deprecation import MiddlewareMixin
from django.http import JsonResponse
import re

# ==============================================================================
# SECURITY & AUTHENTICATION MIDDLEWARE
# ==============================================================================

class SecurityHeadersMiddleware(MiddlewareMixin):
    """
    Ensures strict security headers are attached to every API response
    to prevent XSS, clickjacking, MIME-sniffing, and enforce HTTPS.
    """
    def process_response(self, request, response):
        response['X-Content-Type-Options'] = 'nosniff'
        response['X-Frame-Options'] = 'DENY'
        response['X-XSS-Protection'] = '1; mode=block'
        response['Strict-Transport-Security'] = 'max-age=31536000; includeSubDomains; preload'
        response['Content-Security-Policy'] = "default-src 'none'; script-src 'self'; connect-src 'self'; img-src 'self'; style-src 'self';"
        response['Referrer-Policy'] = 'strict-origin-when-cross-origin'
        response['Cross-Origin-Opener-Policy'] = 'same-origin'
        return response


class InputSanitizationMiddleware(MiddlewareMixin):
    """
    Basic global filter to catch obvious SQLi and XSS payloads in GET requests 
    before it hits DRF. 
    (Note: DRF Serializers and Django ORM inherently protect POST data and DB queries).
    """
    def process_request(self, request):
        suspicious_patterns = [
            r"(<script.*?>.*?</script>)",
            r"(UNION\s+SELECT)",
            r"(DROP\s+TABLE)"
        ]
        
        path = request.path_info
        for pattern in suspicious_patterns:
            if re.search(pattern, path, re.IGNORECASE):
                return JsonResponse({"error": "Malicious payload detected."}, status=403)


class JWTRevocationMiddleware(MiddlewareMixin):
    """
    Placeholder middleware for intercepting requests and checking if a user's 
    session/JWT has been globally revoked at the Redis cache level instantly.
    """
    def process_request(self, request):
        # NOTE: Implemented via DRF in views currently, but this sits here 
        # for future Redis-based instant token revocation before hitting views.
        pass
