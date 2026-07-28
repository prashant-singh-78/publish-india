import uuid
from django.db import models
from django.conf import settings
from django.core.validators import MinValueValidator

class Category(models.Model):
    id = models.UUIDField(primary_key=True, default=uuid.uuid4, editable=False)
    name = models.CharField(max_length=100, unique=True)
    slug = models.SlugField(max_length=100, unique=True)
    description = models.TextField(blank=True, null=True)

    def __str__(self):
        return self.name

class Technology(models.Model):
    id = models.UUIDField(primary_key=True, default=uuid.uuid4, editable=False)
    name = models.CharField(max_length=100, unique=True)
    slug = models.SlugField(max_length=100, unique=True)

    def __str__(self):
        return self.name

class Project(models.Model):
    STATUS_CHOICES = (
        ('draft', 'Draft'),
        ('submitted', 'Submitted'),
        ('pending_review', 'Pending Review'),
        ('changes_requested', 'Changes Requested'),
        ('approved', 'Approved'),
        ('rejected', 'Rejected'),
        ('published', 'Published'),
        ('suspended', 'Suspended'),
        ('archived', 'Archived'),
    )
    
    LICENSE_CHOICES = (
        ('personal', 'Personal'),
        ('commercial', 'Commercial'),
        ('enterprise', 'Enterprise'),
    )

    CURRENCY_CHOICES = (
        ('INR', 'Indian Rupee'),
        ('USD', 'US Dollar'),
    )

    id = models.UUIDField(primary_key=True, default=uuid.uuid4, editable=False)
    publisher = models.ForeignKey(settings.AUTH_USER_MODEL, on_delete=models.CASCADE, related_name='projects')
    
    title = models.CharField(max_length=255)
    slug = models.SlugField(max_length=255, unique=True)
    short_description = models.CharField(max_length=500)
    detailed_description = models.TextField() # Markdown supported
    
    category = models.ForeignKey(Category, on_delete=models.PROTECT, related_name='projects')
    technologies = models.ManyToManyField(Technology, related_name='projects')
    tags = models.JSONField(default=list) # Array of strings
    
    version = models.CharField(max_length=50, default="1.0.0")
    changelog = models.TextField(blank=True, null=True)
    
    license_type = models.CharField(max_length=50, choices=LICENSE_CHOICES, default='personal')
    price = models.DecimalField(max_digits=10, decimal_places=2, validators=[MinValueValidator(0)])
    currency = models.CharField(max_length=3, choices=CURRENCY_CHOICES, default='USD')
    
    # External Links
    github_url = models.URLField(blank=True, null=True)
    live_demo_url = models.URLField(blank=True, null=True)
    documentation_url = models.URLField(blank=True, null=True)
    linkedin_profile = models.URLField(blank=True, null=True)
    
    status = models.CharField(max_length=30, choices=STATUS_CHOICES, default='published')
    
    created_at = models.DateTimeField(auto_now_add=True)
    updated_at = models.DateTimeField(auto_now=True)

    class Meta:
        ordering = ['-created_at']

    def __str__(self):
        return self.title

class ProjectMedia(models.Model):
    id = models.UUIDField(primary_key=True, default=uuid.uuid4, editable=False)
    project = models.OneToOneField(Project, on_delete=models.CASCADE, related_name='media')
    
    # AWS S3 Keys (Not direct URLs, to allow signed URL generation)
    thumbnail_key = models.CharField(max_length=1024, blank=True, null=True)
    gallery_keys = models.JSONField(default=list)
    demo_video_key = models.CharField(max_length=1024, blank=True, null=True)
    documentation_pdf_key = models.CharField(max_length=1024, blank=True, null=True)
    source_code_zip_key = models.CharField(max_length=1024, blank=True, null=True)
    
    created_at = models.DateTimeField(auto_now_add=True)
    updated_at = models.DateTimeField(auto_now=True)

class ProjectVersionHistory(models.Model):
    id = models.UUIDField(primary_key=True, default=uuid.uuid4, editable=False)
    project = models.ForeignKey(Project, on_delete=models.CASCADE, related_name='history')
    version = models.CharField(max_length=50)
    changelog = models.TextField()
    source_code_zip_key = models.CharField(max_length=1024)
    created_at = models.DateTimeField(auto_now_add=True)

class Wishlist(models.Model):
    id = models.UUIDField(primary_key=True, default=uuid.uuid4, editable=False)
    client = models.ForeignKey(settings.AUTH_USER_MODEL, on_delete=models.CASCADE, related_name='wishlist')
    project = models.ForeignKey(Project, on_delete=models.CASCADE, related_name='wishlisted_by')
    created_at = models.DateTimeField(auto_now_add=True)

    class Meta:
        unique_together = ('client', 'project')
        ordering = ['-created_at']

class RecentlyViewed(models.Model):
    id = models.UUIDField(primary_key=True, default=uuid.uuid4, editable=False)
    client = models.ForeignKey(settings.AUTH_USER_MODEL, on_delete=models.CASCADE, related_name='recently_viewed')
    project = models.ForeignKey(Project, on_delete=models.CASCADE)
    viewed_at = models.DateTimeField(auto_now=True)

    class Meta:
        unique_together = ('client', 'project')
        ordering = ['-viewed_at']

class ProjectReport(models.Model):
    id = models.UUIDField(primary_key=True, default=uuid.uuid4, editable=False)
    project = models.ForeignKey(Project, on_delete=models.CASCADE, related_name='reports')
    client = models.ForeignKey(settings.AUTH_USER_MODEL, on_delete=models.SET_NULL, null=True, blank=True)
    
    reason = models.CharField(max_length=255)
    details = models.TextField(blank=True, null=True)
    status = models.CharField(max_length=20, default='pending') # pending, reviewed, resolved
    
    created_at = models.DateTimeField(auto_now_add=True)
