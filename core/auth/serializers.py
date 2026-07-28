import re
from rest_framework import serializers
from django.contrib.auth import get_user_model
from django.contrib.auth.password_validation import validate_password
from django.core.exceptions import ValidationError as DjangoValidationError

User = get_user_model()

# ==============================================================================
# REGISTRATION SERIALIZERS
# ==============================================================================

class UserRegistrationSerializer(serializers.ModelSerializer):
    password = serializers.CharField(write_only=True, required=True, style={'input_type': 'password'})
    confirm_password = serializers.CharField(write_only=True, required=True, style={'input_type': 'password'})
    full_name = serializers.CharField(write_only=True, required=False, allow_blank=True)
    phone_number = serializers.CharField(write_only=True, required=False, allow_blank=True)
    
    class Meta:
        model = User
        fields = ('id', 'email', 'password', 'confirm_password', 'full_name', 'phone_number')

    def validate_phone_number(self, value):
        phone_regex = re.compile(r'^\+?1?\d{9,15}$')
        if not phone_regex.match(value):
            raise serializers.ValidationError("Phone number must be entered in the format: '+999999999'. Up to 15 digits allowed.")
        return value

    def validate_email(self, value):
        if User.objects.filter(email=value).exists() or User.objects.filter(username=value).exists():
            raise serializers.ValidationError("A user with this email already exists.")
        return value

    def validate(self, attrs):
        if attrs['password'] != attrs['confirm_password']:
            raise serializers.ValidationError({"password": "Password fields didn't match."})
            
        try:
            validate_password(attrs['password'])
        except DjangoValidationError as e:
            raise serializers.ValidationError({"password": list(e.messages)})
            
        return attrs

    def create(self, validated_data):
        from django.contrib.auth.models import Group
        validated_data.pop('confirm_password')
        full_name = validated_data.pop('full_name', '')
        validated_data.pop('phone_number', '') # Discard phone number or save to profile if exists
        
        user = User.objects.create_user(
            username=validated_data['email'], # Use email as username
            email=validated_data['email'],
            password=validated_data['password'],
            first_name=full_name[:30] # map full_name to first_name safely
        )
        user.email_verified = False
        user.save()
        
        role_name = self.initial_data.get('role', 'Client')
        if role_name in ['Client', 'Publisher', 'Admin']:
            group, created = Group.objects.get_or_create(name=role_name)
            user.groups.add(group)
            
        return user

class ResendVerificationEmailSerializer(serializers.Serializer):
    email = serializers.EmailField(required=True)
    def validate_email(self, value):
        try:
            user = User.objects.get(email=value)
        except User.DoesNotExist:
            raise serializers.ValidationError("User does not exist.")
        if getattr(user, 'email_verified', False):
            raise serializers.ValidationError("This email is already verified.")
        return user


# ==============================================================================
# LOGIN & LOGOUT SERIALIZERS
# ==============================================================================

class LoginSerializer(serializers.Serializer):
    email = serializers.EmailField(required=True)
    password = serializers.CharField(write_only=True, required=True, style={'input_type': 'password'})
    remember_me = serializers.BooleanField(default=False)

    def validate(self, attrs):
        if not attrs.get('email') or not attrs.get('password'):
            raise serializers.ValidationError("Must include 'email' and 'password'.")
        return attrs

class LogoutSerializer(serializers.Serializer):
    refresh_token = serializers.CharField(required=True)


# ==============================================================================
# PASSWORD RECOVERY & MFA SERIALIZERS
# ==============================================================================

class ForgotPasswordSerializer(serializers.Serializer):
    email = serializers.EmailField(required=True)

class ResetPasswordSerializer(serializers.Serializer):
    uidb64 = serializers.CharField(required=True)
    token = serializers.CharField(required=True)
    new_password = serializers.CharField(write_only=True, required=True, style={'input_type': 'password'})
    confirm_password = serializers.CharField(write_only=True, required=True, style={'input_type': 'password'})

    def validate(self, attrs):
        if attrs['new_password'] != attrs['confirm_password']:
            raise serializers.ValidationError({"new_password": "Passwords do not match."})
            
        try:
            validate_password(attrs['new_password'])
        except DjangoValidationError as e:
            raise serializers.ValidationError({"new_password": list(e.messages)})
            
        return attrs

class VerifyOTPSerializer(serializers.Serializer):
    user_id = serializers.UUIDField(required=True)
    otp_code = serializers.CharField(required=True, min_length=6, max_length=6)
