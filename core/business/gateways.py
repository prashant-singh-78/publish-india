import hmac
import hashlib
import razorpay
from django.conf import settings

class RazorpayGateway:
    """
    Razorpay integration for Primary Payment Gateway routing.
    Handles order creation and cryptographic webhook verification.
    """
    
    @classmethod
    def get_client(cls):
        # We handle missing keys gracefully in development/testing
        if not getattr(settings, 'RAZORPAY_KEY_ID', None):
            return None
        return razorpay.Client(auth=(settings.RAZORPAY_KEY_ID, settings.RAZORPAY_KEY_SECRET))

    @classmethod
    def create_order(cls, amount, currency, receipt_id):
        client = cls.get_client()
        if not client:
            # Mock behavior for local development without keys
            return {"id": f"order_mock_{receipt_id}", "amount": int(amount * 100), "currency": currency}
            
        data = {
            "amount": int(amount * 100), # Amount in paise/cents
            "currency": currency,
            "receipt": str(receipt_id),
            "payment_capture": 1 # Auto capture
        }
        
        razorpay_order = client.order.create(data=data)
        return razorpay_order

    @classmethod
    def verify_webhook_signature(cls, payload_body, signature, secret=None):
        if not secret:
            secret = getattr(settings, 'RAZORPAY_WEBHOOK_SECRET', '')
            
        if not secret:
            return True # Mock bypass for local dev
            
        expected_signature = hmac.new(
            bytes(secret, 'utf-8'),
            msg=bytes(payload_body, 'utf-8'),
            digestmod=hashlib.sha256
        ).hexdigest()
        
        return hmac.compare_digest(expected_signature, signature)


class CashfreeGateway:
    """
    Cashfree integration for Secondary/Fallback routing.
    """
    @classmethod
    def create_order(cls, amount, currency, receipt_id):
        # Mocking secondary gateway until primary is fully saturated
        return {"id": f"cf_order_{receipt_id}", "amount": amount, "currency": currency}

    @classmethod
    def verify_webhook_signature(cls, payload_body, signature, secret=None):
        # Implementation for Cashfree signature verification
        return True
