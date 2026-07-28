from rest_framework import viewsets, status
from rest_framework.decorators import action
from rest_framework.response import Response
from rest_framework.permissions import IsAuthenticated, AllowAny
from .models import Project
from .serializers import ProjectSerializer, PreSignedURLSerializer
from .services import S3Service, ProjectManagementService
from core.auth.permissions import IsPublisherRole # From Phase 2

class PublisherProjectViewSet(viewsets.ModelViewSet):
    """
    ViewSet for Publishers to manage their projects.
    """
    serializer_class = ProjectSerializer
    permission_classes = [IsAuthenticated, IsPublisherRole]
    
    def get_queryset(self):
        # Publisher can only see their own projects
        return Project.objects.filter(publisher=self.request.user)
        
    def perform_create(self, serializer):
        # Auto-assign publisher
        serializer.save(publisher=self.request.user)

    @action(detail=False, methods=['post'], url_path='generate-upload-url')
    def generate_upload_url(self, request):
        """
        Endpoint to generate an S3 pre-signed URL for direct frontend uploads.
        """
        serializer = PreSignedURLSerializer(data=request.data)
        if serializer.is_valid():
            filename = serializer.validated_data['filename']
            file_type = serializer.validated_data['file_type']
            
            result = S3Service.generate_presigned_post(request.user.id, filename, file_type)
            return Response(result, status=status.HTTP_200_OK)
        return Response(serializer.errors, status=status.HTTP_400_BAD_REQUEST)

    @action(detail=True, methods=['post'])
    def submit(self, request, pk=None):
        """Submit project for review."""
        try:
            project = ProjectManagementService.submit_for_review(pk, request.user)
            return Response({"status": "Submitted for review successfully."})
        except Exception as e:
            return Response({"error": str(e)}, status=status.HTTP_400_BAD_REQUEST)

    @action(detail=True, methods=['post'])
    def duplicate(self, request, pk=None):
        """Duplicate an existing project."""
        try:
            new_project = ProjectManagementService.duplicate_project(pk, request.user)
            serializer = self.get_serializer(new_project)
            return Response(serializer.data, status=status.HTTP_201_CREATED)
        except Exception as e:
            return Response({"error": str(e)}, status=status.HTTP_400_BAD_REQUEST)

    @action(detail=True, methods=['post'])
    def archive(self, request, pk=None):
        """Archive a project."""
        try:
            ProjectManagementService.archive_project(pk, request.user)
            return Response({"status": "Project archived."})
        except Exception as e:
            return Response({"error": str(e)}, status=status.HTTP_400_BAD_REQUEST)

from rest_framework import filters
from django_filters.rest_framework import DjangoFilterBackend
from .models import Wishlist, RecentlyViewed, Category
from .serializers import CategorySerializer, TechnologySerializer

class PublicProjectViewSet(viewsets.ReadOnlyModelViewSet):
    """
    Client-facing API for Discovery, Search, and Filtering.
    """
    serializer_class = ProjectSerializer
    filter_backends = [DjangoFilterBackend, filters.SearchFilter, filters.OrderingFilter]
    search_fields = ['title', 'short_description', 'tags']
    ordering_fields = ['price', 'created_at', 'rating']
    filterset_fields = ['category__slug', 'license_type', 'currency']

    def get_queryset(self):
        # Strict scope: Only published projects
        queryset = Project.objects.filter(status='published').select_related('category', 'publisher')
        
        # Custom Advanced Filters
        min_price = self.request.query_params.get('min_price')
        max_price = self.request.query_params.get('max_price')
        techs = self.request.query_params.getlist('technologies')
        
        if min_price:
            queryset = queryset.filter(price__gte=min_price)
        if max_price:
            queryset = queryset.filter(price__lte=max_price)
        if techs:
            queryset = queryset.filter(technologies__slug__in=techs).distinct()
            
        return queryset

    from django.utils.decorators import method_decorator
    from django.views.decorators.cache import cache_page

    @method_decorator(cache_page(60 * 15))
    @action(detail=False, methods=['get'])
    def homepage(self, request):
        lanes = DiscoveryService.get_homepage_lanes()
        return Response({
            "featured": self.get_serializer(lanes['featured'], many=True).data,
            "trending": self.get_serializer(lanes['trending'], many=True).data,
            "new_arrivals": self.get_serializer(lanes['new_arrivals'], many=True).data
        })

class CategoryViewSet(viewsets.ReadOnlyModelViewSet):
    """
    Client-facing API for listing categories.
    """
    queryset = Category.objects.all()
    serializer_class = CategorySerializer
    permission_classes = [AllowAny]

from .serializers import WishlistSerializer

class WishlistViewSet(viewsets.ModelViewSet):
    """
    API for managing user wishlists.
    """
    serializer_class = WishlistSerializer
    permission_classes = [IsAuthenticated]

    def get_queryset(self):
        return Wishlist.objects.filter(client=self.request.user)

    def perform_create(self, serializer):
        serializer.save(client=self.request.user)

    @action(detail=False, methods=['post'], url_path='toggle')
    def toggle(self, request):
        project_id = request.data.get('project_id')
        if not project_id:
            return Response({"error": "project_id is required"}, status=status.HTTP_400_BAD_REQUEST)
            
        try:
            wishlist_item = Wishlist.objects.get(client=request.user, project_id=project_id)
            wishlist_item.delete()
            return Response({"status": "removed"})
        except Wishlist.DoesNotExist:
            Wishlist.objects.create(client=request.user, project_id=project_id)
            return Response({"status": "added"})
