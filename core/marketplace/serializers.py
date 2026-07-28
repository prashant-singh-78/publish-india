from rest_framework import serializers
from .models import Project, ProjectMedia, Category, Technology, Wishlist

class CategorySerializer(serializers.ModelSerializer):
    class Meta:
        model = Category
        fields = ['id', 'name', 'slug']

class TechnologySerializer(serializers.ModelSerializer):
    class Meta:
        model = Technology
        fields = ['id', 'name', 'slug']

class ProjectMediaSerializer(serializers.ModelSerializer):
    class Meta:
        model = ProjectMedia
        fields = [
            'thumbnail_key', 
            'gallery_keys', 
            'demo_video_key', 
            'documentation_pdf_key', 
            'source_code_zip_key'
        ]

class ProjectSerializer(serializers.ModelSerializer):
    media = ProjectMediaSerializer(required=False)
    
    class Meta:
        model = Project
        fields = [
            'id', 'title', 'slug', 'short_description', 'detailed_description',
            'category', 'technologies', 'tags', 'version', 'changelog',
            'license_type', 'price', 'currency', 'github_url', 'live_demo_url',
            'documentation_url', 'linkedin_profile', 'status', 'created_at', 'updated_at',
            'media'
        ]
        read_only_fields = ['id', 'status', 'created_at', 'updated_at']

    def validate_price(self, value):
        if value < 0:
            raise serializers.ValidationError("Price cannot be negative.")
        return value

    def create(self, validated_data):
        media_data = validated_data.pop('media', None)
        technologies = validated_data.pop('technologies', [])
        
        project = Project.objects.create(**validated_data)
        project.technologies.set(technologies)
        
        if media_data:
            ProjectMedia.objects.create(project=project, **media_data)
            
        return project

    def update(self, instance, validated_data):
        media_data = validated_data.pop('media', None)
        technologies = validated_data.pop('technologies', None)
        
        for attr, value in validated_data.items():
            setattr(instance, attr, value)
        instance.save()
        
        if technologies is not None:
            instance.technologies.set(technologies)
            
        if media_data is not None:
            if hasattr(instance, 'media'):
                for attr, value in media_data.items():
                    setattr(instance.media, attr, value)
                instance.media.save()
            else:
                ProjectMedia.objects.create(project=instance, **media_data)
                
        return instance

class WishlistSerializer(serializers.ModelSerializer):
    project_details = ProjectSerializer(source='project', read_only=True)
    
    class Meta:
        model = Wishlist
        fields = ['id', 'client', 'project', 'project_details', 'created_at']
        read_only_fields = ['id', 'client', 'created_at']

class PreSignedURLSerializer(serializers.Serializer):
    filename = serializers.CharField(max_length=255)
    file_type = serializers.CharField(max_length=100)
    
    def validate_file_type(self, value):
        allowed_types = ['application/zip', 'image/jpeg', 'image/png', 'application/pdf', 'video/mp4']
        if value not in allowed_types:
            raise serializers.ValidationError("Unsupported file type.")
        return value
