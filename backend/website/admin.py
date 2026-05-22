from django.contrib import admin
from .models import Profile, Project, Blog, Experience


@admin.register(Profile)
class ProfileAdmin(admin.ModelAdmin):
    list_display = ["name", "title", "email", "updated_at"]
    readonly_fields = ["created_at", "updated_at"]


@admin.register(Project)
class ProjectAdmin(admin.ModelAdmin):
    list_display = ["name", "featured", "order", "created_at"]
    list_filter = ["featured"]
    list_editable = ["featured", "order"]
    search_fields = ["name", "description"]


@admin.register(Blog)
class BlogAdmin(admin.ModelAdmin):
    list_display = ["title", "published", "published_at", "created_at"]
    list_filter = ["published", "published_at"]
    search_fields = ["title", "content"]
    prepopulated_fields = {"slug": ("title",)}
    date_hierarchy = "created_at"


@admin.register(Experience)
class ExperienceAdmin(admin.ModelAdmin):
    list_display = [
        "position",
        "company",
        "start_date",
        "end_date",
        "is_current",
        "order",
    ]
    list_filter = ["is_current"]
    list_editable = ["order"]
