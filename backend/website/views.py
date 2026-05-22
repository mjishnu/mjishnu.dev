from rest_framework import viewsets, status
from rest_framework.decorators import action
from rest_framework.response import Response
from rest_framework.views import APIView
from .models import Profile, Project, Blog, Experience
from .serializers import (
    ProfileSerializer,
    ProjectSerializer,
    BlogListSerializer,
    BlogDetailSerializer,
    ExperienceSerializer,
)


class ProfileView(APIView):
    """Get the single profile instance"""

    def get(self, request):
        try:
            profile = Profile.objects.first()
            if profile:
                serializer = ProfileSerializer(profile, context={"request": request})
                return Response(serializer.data)
            return Response(
                {"detail": "Profile not found"}, status=status.HTTP_404_NOT_FOUND
            )
        except Exception as e:
            return Response(
                {"detail": str(e)}, status=status.HTTP_500_INTERNAL_SERVER_ERROR
            )


class ProjectViewSet(viewsets.ReadOnlyModelViewSet):
    """Read-only viewset for projects"""

    queryset = Project.objects.all()
    serializer_class = ProjectSerializer

    @action(detail=False, methods=["get"])
    def featured(self, request):
        """Get only featured projects"""
        featured = self.queryset.filter(featured=True)
        serializer = self.get_serializer(featured, many=True)
        return Response(serializer.data)


class BlogViewSet(viewsets.ReadOnlyModelViewSet):
    """Read-only viewset for published blogs"""

    queryset = Blog.objects.filter(published=True)
    lookup_field = "slug"

    def get_serializer_class(self):
        if self.action == "retrieve":
            return BlogDetailSerializer
        return BlogListSerializer

    @action(detail=False, methods=["get"])
    def recent(self, request):
        """Get 3 most recent blogs"""
        recent = self.queryset[:3]
        serializer = BlogListSerializer(recent, many=True, context={"request": request})
        return Response(serializer.data)


class ExperienceViewSet(viewsets.ReadOnlyModelViewSet):
    """Read-only viewset for experiences"""

    queryset = Experience.objects.all()
    serializer_class = ExperienceSerializer
