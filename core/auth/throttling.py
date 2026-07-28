from rest_framework.throttling import AnonRateThrottle

class LoginAttemptThrottle(AnonRateThrottle):
    rate = '100/min'

class PasswordResetThrottle(AnonRateThrottle):
    rate = '3/hour'

class OTPRequestThrottle(AnonRateThrottle):
    rate = '5/hour'
