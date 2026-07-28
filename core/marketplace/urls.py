from django.urls import path, include
from rest_framework.routers import DefaultRouter
from .views import PublisherProjectViewSet, PublicProjectViewSet, CategoryViewSet, WishlistViewSet

router = DefaultRouter()
router.register(r'publisher/projects', PublisherProjectViewSet, basename='publisher-project')
router.register(r'public/projects', PublicProjectViewSet, basename='public-project')
router.register(r'categories', CategoryViewSet, basename='category')
router.register(r'wishlist', WishlistViewSet, basename='wishlist')

urlpatterns = [
    path('', include(router.urls)),
]
