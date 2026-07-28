from rest_framework.permissions import BasePermission

# ==============================================================================
# ROLE-BASED ACCESS CONTROL (RBAC) PERMISSIONS
# ==============================================================================

class IsAdminRole(BasePermission):
    """
    Allows access only to users with the 'Admin' role.
    """
    def has_permission(self, request, view):
        return bool(
            request.user and 
            request.user.is_authenticated and 
            (request.user.is_superuser or request.user.is_staff or request.user.groups.filter(name='Admin').exists())
        )

class IsPublisherRole(BasePermission):
    """
    Allows access only to users with the 'Publisher' role.
    """
    def has_permission(self, request, view):
        if request.user and request.user.is_authenticated:
            if request.user.is_superuser or request.user.is_staff:
                return True
            if request.user.groups.filter(name='Publisher').exists():
                return True
        return False

class IsClientRole(BasePermission):
    """
    Allows access only to users with the 'Client' role.
    """
    def has_permission(self, request, view):
        return bool(
            request.user and 
            request.user.is_authenticated and 
            request.user.groups.filter(name='Client').exists()
        )
