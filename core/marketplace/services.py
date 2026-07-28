import uuid
import logging
from django.conf import settings
from .models import Project, ProjectMedia, ProjectVersionHistory

logger = logging.getLogger(__name__)

class S3Service:
    """
    Handles secure generation of AWS S3 pre-signed URLs.
    This enables the React frontend to upload large ZIP/Video files 
    directly to S3, saving Django memory and bandwidth.
    """
    @staticmethod
    def generate_presigned_post(user_id, filename, file_type):
        """
        Returns a pre-signed URL and the exact S3 Key where the file will be stored.
        """
        ALLOWED_EXTENSIONS = {'.png', '.jpg', '.jpeg', '.mp4', '.zip', '.pdf'}
        ALLOWED_MIME_TYPES = {
            'image/png', 'image/jpeg', 'video/mp4',
            'application/zip', 'application/x-zip-compressed', 'application/pdf'
        }

        if file_type not in ALLOWED_MIME_TYPES:
            raise ValueError(f"File type {file_type} is not allowed.")
            
        import os
        ext = os.path.splitext(filename)[1].lower()
        if ext not in ALLOWED_EXTENSIONS:
            raise ValueError(f"File extension {ext} is not allowed.")

        # Security: Force strict pathing
        safe_name = "".join([c for c in os.path.splitext(filename)[0] if c.isalpha() or c.isdigit() or c==' ']).rstrip()
        if not safe_name:
            safe_name = "upload"
        safe_filename = f"{safe_name}{ext}"
        
        object_key = f"projects/{user_id}/{uuid.uuid4()}/{safe_filename}"
        
        # MOCK BOTO3 IMPLEMENTATION
        # In production:
        # s3 = boto3.client('s3', region_name=settings.AWS_REGION)
        # url = s3.generate_presigned_url(ClientMethod='put_object', Params={'Bucket': settings.AWS_BUCKET, 'Key': object_key, 'ContentType': file_type}, ExpiresIn=3600)
        
        mock_upload_url = f"https://s3.ap-south-1.amazonaws.com/publishindia-bucket/{object_key}?X-Amz-Signature=MOCK"
        
        return {
            "upload_url": mock_upload_url,
            "s3_key": object_key
        }


class ProjectManagementService:
    """
    Handles core business logic for Publishers managing their projects.
    """
    @staticmethod
    def duplicate_project(project_id, user):
        original = Project.objects.get(id=project_id, publisher=user)
        
        original.pk = None
        original.title = f"Copy of {original.title}"
        original.slug = f"{original.slug}-copy-{uuid.uuid4().hex[:6]}"
        original.status = 'draft'
        original.save()
        
        # Clone media if exists
        try:
            media = original.media
            media.pk = None
            media.project = original
            media.save()
        except Exception:
            pass
            
        return original

    @staticmethod
    def archive_project(project_id, user):
        project = Project.objects.get(id=project_id, publisher=user)
        if project.status in ['published', 'suspended']:
            project.status = 'archived'
            project.save()
            return True
        raise ValueError("Only published or suspended projects can be archived.")

    @staticmethod
    def submit_for_review(project_id, user):
        project = Project.objects.get(id=project_id, publisher=user)
        
        # Validation
        if not project.title or not project.short_description or not project.detailed_description:
            raise ValueError("All description fields must be filled before submission.")
            
        if not hasattr(project, 'media') or not project.media.source_code_zip_key:
            raise ValueError("You must upload the Source Code ZIP before submitting.")
            
        project.status = 'submitted'
        project.save()
        return project

class DiscoveryService:
    """
    Handles cached retrieval of public marketplace data for the storefront.
    Optimized for performance with Redis/LocMem caching.
    """
    @staticmethod
    def get_homepage_lanes():
        from django.core.cache import cache
        
        cache_key = 'homepage_lanes_data'
        cached_data = cache.get(cache_key)
        
        if cached_data:
            return cached_data
            
        # Optimization: select_related for publisher and category
        base_qs = Project.objects.filter(status='published').select_related('publisher', 'category')
        
        featured = base_qs.order_by('-created_at')[:8]
        trending = base_qs.order_by('?')[:8] # Mock trending, in production use Analytics
        new_arrivals = base_qs.order_by('-created_at')[:8]
        
        data = {
            "featured": featured,
            "trending": trending,
            "new_arrivals": new_arrivals
        }
        
        # Cache for 15 minutes (900 seconds)
        cache.set(cache_key, data, 900)
        
        return data

