from django.contrib import admin
from django.contrib.auth.models import Group
from django.shortcuts import redirect
from django.urls import reverse
from django.utils.html import format_html

from . import models

admin.site.site_header = "Portfolio boshqaruvi"
admin.site.site_title = "Portfolio"
admin.site.index_title = "Sayt ma’lumotlari"
admin.site.enable_nav_sidebar = False

admin.site.unregister(Group)

CODES = ("uz", "en", "ru")

# The order of the sections on the admin's first page (the same as on the site).
MENU = ["Profile", "SkillCategory", "Experience", "Project", "Education", "Certificate", "Achievement"]

_get_app_list = admin.site.get_app_list


def get_app_list(request, app_label=None):
    apps = _get_app_list(request, app_label)
    for app in apps:
        if app["app_label"] == "portfolio":
            app["models"].sort(key=lambda model: MENU.index(model["object_name"]))
    return sorted(apps, key=lambda app: app["app_label"] != "portfolio")


admin.site.get_app_list = get_app_list


def row(name):
    """The three language versions of a short field, side by side."""
    return tuple(f"{name}_{code}" for code in CODES)


def stack(name):
    """The three language versions of a long field, one under another."""
    return [f"{name}_{code}" for code in CODES]


def thumb(field, height=44):
    if not field:
        return "—"
    return format_html('<img src="{}" alt="" style="height:{}px;border-radius:8px">', field.url, height)


class Inline(admin.StackedInline):
    extra = 0
    classes = ["pf-inline"]


class RowInline(admin.TabularInline):
    extra = 0
    classes = ["pf-inline"]


# ── Profile ─────────────────────────────────────────────────────────────


class ParagraphInline(Inline):
    model = models.AboutParagraph
    fields = [*stack("text"), "order"]


class PrincipleInline(Inline):
    model = models.Principle
    fields = [row("title"), *stack("text"), "order"]


class InterestInline(RowInline):
    model = models.Interest
    fields = [*row("name"), "order"]


class SoftSkillInline(RowInline):
    model = models.SoftSkill
    fields = [*row("name"), "order"]


@admin.register(models.Profile)
class ProfileAdmin(admin.ModelAdmin):
    inlines = [ParagraphInline, PrincipleInline, InterestInline, SoftSkillInline]
    fieldsets = [
        ("Asosiy", {"fields": [("first_name", "last_name"), row("title"), *stack("intro"), row("location"), "time_zone"]}),
        ("Holat", {"fields": ["available", row("availability_text")]}),
        ("Rasm va CV", {"fields": ["portrait", ("cv_uz", "cv_en", "cv_ru"), "site_url"]}),
        ("Men haqimda · katta shior", {
            "fields": stack("statement"),
            "description": "So‘zni *yulduzchalar* orasiga olsangiz, u kursiv va rangli chiqadi.",
        }),
        ("Aloqa", {"fields": [row("contact_heading"), *stack("contact_message"), ("email", "phone"), ("telegram", "github"), "linkedin"]}),
    ]

    def has_add_permission(self, request):
        return not models.Profile.objects.exists()

    def has_delete_permission(self, request, obj=None):
        return False

    def changelist_view(self, request, extra_context=None):
        profile = models.Profile.objects.first()
        if profile:
            return redirect(reverse("admin:portfolio_profile_change", args=[profile.pk]))
        return super().changelist_view(request, extra_context)


# ── Skills ──────────────────────────────────────────────────────────────


class SkillInline(RowInline):
    model = models.Skill
    fields = [*row("name"), *row("note"), "order"]


@admin.register(models.SkillCategory)
class SkillCategoryAdmin(admin.ModelAdmin):
    inlines = [SkillInline]
    list_display = ["title_uz", "skill_list", "order"]
    list_editable = ["order"]
    fields = [row("title"), row("summary"), "order"]

    @admin.display(description="Ko‘nikmalar")
    def skill_list(self, obj):
        return ", ".join(skill.name_uz for skill in obj.skills.all())


# ── Experience ──────────────────────────────────────────────────────────


class DutyInline(RowInline):
    model = models.Duty
    fields = [*row("text"), "order"]


class ResultInline(RowInline):
    model = models.Result
    fields = [*row("text"), "order"]


@admin.register(models.Experience)
class ExperienceAdmin(admin.ModelAdmin):
    inlines = [DutyInline, ResultInline]
    list_display = ["company_uz", "role_uz", "period_uz", "order"]
    list_editable = ["order"]
    fields = [row("company"), "website", row("role"), row("period"), row("location"), *stack("summary"), "tech", "order"]


# ── Projects ────────────────────────────────────────────────────────────


class ProjectParagraphInline(Inline):
    model = models.ProjectParagraph
    fields = [*stack("text"), "order"]


class FeatureInline(RowInline):
    model = models.ProjectFeature
    fields = [*row("text"), "order"]


@admin.register(models.Project)
class ProjectAdmin(admin.ModelAdmin):
    inlines = [ProjectParagraphInline, FeatureInline]
    list_display = ["preview", "name_uz", "type_uz", "year", "is_published", "is_small", "order"]
    list_display_links = ["preview", "name_uz"]
    list_editable = ["is_published", "is_small", "order"]
    prepopulated_fields = {"slug": ["name_uz"]}
    fieldsets = [
        ("Asosiy", {"fields": [row("name"), "slug", row("type"), row("role"), ("year", "order", "is_published", "is_small")]}),
        ("Tavsif", {"fields": [*stack("description"), "tech", ("live", "github")]}),
        ("Muqova", {"fields": [("cover", "cover_light"), "video", "tone"]}),
    ]

    @admin.display(description="Rasm")
    def preview(self, obj):
        return thumb(obj.cover or obj.cover_light)


# ── Education, certificates, achievements ───────────────────────────────


@admin.register(models.Education)
class EducationAdmin(admin.ModelAdmin):
    list_display = ["title_uz", "place_uz", "period", "order"]
    list_editable = ["order"]
    fields = [row("title"), row("place"), "period", row("note"), "order"]


@admin.register(models.Certificate)
class CertificateAdmin(admin.ModelAdmin):
    list_display = ["preview", "title_uz", "place_uz", "period", "order"]
    list_display_links = ["preview", "title_uz"]
    list_editable = ["order"]
    fields = [row("title"), row("place"), "period", row("note"), "image", "link", "order"]

    @admin.display(description="Rasm")
    def preview(self, obj):
        return thumb(obj.image)


@admin.register(models.Achievement)
class AchievementAdmin(admin.ModelAdmin):
    list_display = ["title_uz", "year", "order"]
    list_editable = ["order"]
    fields = [row("title"), "year", *stack("description"), "order"]
