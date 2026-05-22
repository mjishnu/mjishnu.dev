from rest_framework import serializers
from .models import Profile, Project, Blog, Experience


class ProfileSerializer(serializers.ModelSerializer):
    class Meta:
        model = Profile
        fields = [
            "id",
            "name",
            "title",
            "bio",
            "avatar",
            "email",
            "location",
            "github",
            "linkedin",
            "twitter",
            "skills",
            "resume",
            "created_at",
            "updated_at",
        ]


class ProjectSerializer(serializers.ModelSerializer):
    class Meta:
        model = Project
        fields = [
            "id",
            "name",
            "description",
            "tech_stack",
            "image",
            "github_url",
            "live_url",
            "featured",
            "order",
            "created_at",
            "updated_at",
        ]


class BlogListSerializer(serializers.ModelSerializer):
    """Serializer for blog listing (without full content)"""

    class Meta:
        model = Blog
        fields = [
            "id",
            "title",
            "slug",
            "excerpt",
            "cover_image",
            "published",
            "published_at",
            "tags",
            "created_at",
        ]


class BlogDetailSerializer(serializers.ModelSerializer):
    """Serializer for single blog with full content"""

    class Meta:
        model = Blog
        fields = [
            "id",
            "title",
            "slug",
            "excerpt",
            "content",
            "cover_image",
            "published",
            "published_at",
            "tags",
            "created_at",
            "updated_at",
        ]


class ExperienceSerializer(serializers.ModelSerializer):
    class Meta:
        model = Experience
        fields = [
            "id",
            "company",
            "position",
            "description",
            "start_date",
            "end_date",
            "is_current",
            "tech_stack",
            "order",
        ]
