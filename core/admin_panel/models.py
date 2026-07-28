from django.db import models
from django.conf import settings

class AdminAuditLog(models.Model):
    """
    Strict audit logging for all destructive/administrative actions.
    """
    ACTION_CHOICES = (
        ('SUSPEND_USER', 'Suspend User'),
        ('ACTIVATE_USER', 'Activate User'),
        ('DELETE_USER', 'Delete User'),
        ('RESET_PASSWORD', 'Reset Password'),
        ('VERIFY_PUBLISHER', 'Verify Publisher'),
        ('REJECT_PUBLISHER', 'Reject Publisher'),
        ('BAN_PUBLISHER', 'Ban Publisher'),
        ('APPROVE_PROJECT', 'Approve Project'),
        ('REJECT_PROJECT', 'Reject Project'),
        ('REQUEST_CHANGES', 'Request Changes'),
        ('REMOVE_PROJECT', 'Remove Project'),
        ('ARCHIVE_PROJECT', 'Archive Project'),
        ('RESTORE_PROJECT', 'Restore Project'),
    )

    admin_user = models.ForeignKey(settings.AUTH_USER_MODEL, on_delete=models.SET_NULL, null=True, related_name='admin_actions')
    action = models.CharField(max_length=50, choices=ACTION_CHOICES)
    target_id = models.CharField(max_length=255, help_text="ID of the user, publisher, or project affected")
    target_type = models.CharField(max_length=50, help_text="'User', 'Publisher', or 'Project'")
    ip_address = models.GenericIPAddressField(null=True, blank=True)
    created_at = models.DateTimeField(auto_now_add=True)
    details = models.TextField(blank=True, help_text="Optional context like rejection reason")

    def __str__(self):
        return f"{self.admin_user} -> {self.action} on {self.target_type}({self.target_id})"

    class Meta:
        ordering = ['-created_at']
