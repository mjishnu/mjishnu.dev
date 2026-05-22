from django.urls import path, include
from rest_framework.routers import DefaultRouter
from .views import ProfileView, ProjectViewSet, BlogViewSet, ExperienceViewSet

router = DefaultRouter()
router.register(r"projects", ProjectViewSet, basename="project")
router.register(r"blogs", BlogViewSet, basename="blog")
router.register(r"experiences", ExperienceViewSet, basename="experience")

urlpatterns = [
    path("profile/", ProfileView.as_view(), name="profile"),
    path("", include(router.urls)),
]
