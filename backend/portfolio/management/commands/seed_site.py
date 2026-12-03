"""
Fills an empty database with the content the site started with (seed.json,
plus the pictures and CV files from ../public). Does nothing if a profile
already exists, so it is safe to run again.

    python manage.py seed_site
"""

import json
from pathlib import Path

from django.conf import settings
from django.core.files import File
from django.core.management.base import BaseCommand

from portfolio import models

PUBLIC = settings.BASE_DIR.parent / "public"


def tr(name, value):
    """{"uz": …} or a plain string → name_uz / name_en / name_ru keyword arguments."""
    if isinstance(value, str):
        value = {"uz": value, "en": value, "ru": value}
    value = value or {}
    return {f"{name}_{code}": value.get(code, "") for code in ("uz", "en", "ru")}


def attach(field, public_path):
    path = PUBLIC / public_path.lstrip("/") if public_path else None
    if path and path.is_file():
        with path.open("rb") as handle:
            field.save(path.name, File(handle), save=False)


class Command(BaseCommand):
    help = "Boshlang‘ich ma’lumotlarni bazaga yozadi (baza bo‘sh bo‘lsa)."

    def handle(self, *args, **options):
        if models.Profile.objects.exists():
            self.stdout.write("Bazada ma’lumot bor, hech narsa o‘zgartirilmadi.")
            return

        data = json.loads((Path(__file__).parent / "seed.json").read_text(encoding="utf-8"))
        p, about, contact = data["profile"], data["about"], data["contact"]

        profile = models.Profile(
            first_name=p["firstName"],
            last_name=p["lastName"],
            time_zone=p["timeZone"],
            available=p["available"],
            site_url=p["url"],
            email=contact["email"],
            telegram=(contact.get("telegram") or {}).get("label", "").lstrip("@"),
            github=(contact.get("github") or {}).get("label", ""),
            linkedin=(contact.get("linkedin") or {}).get("href", ""),
            phone=(contact.get("phone") or {}).get("label", ""),
            **tr("title", p["title"]),
            **tr("intro", p["intro"]),
            **tr("location", p["location"]),
            **tr("availability_text", p["availabilityText"]),
            **tr("statement", about["statement"]),
            **tr("contact_heading", contact["heading"]),
            **tr("contact_message", contact["message"]),
        )
        attach(profile.portrait, p.get("portrait"))
        for code in ("uz", "en", "ru"):
            attach(getattr(profile, f"cv_{code}"), p["cv"][code] if isinstance(p["cv"], dict) else p["cv"])
        profile.save()

        for i, text in enumerate(about["paragraphs"]):
            models.AboutParagraph.objects.create(profile=profile, order=i, **tr("text", text))
        for i, item in enumerate(about["philosophy"]):
            models.Principle.objects.create(profile=profile, order=i, **tr("title", item["title"]), **tr("text", item["text"]))
        for i, name in enumerate(about["interests"]):
            models.Interest.objects.create(profile=profile, order=i, **tr("name", name))
        for i, name in enumerate(about["softSkills"]):
            models.SoftSkill.objects.create(profile=profile, order=i, **tr("name", name))

        for i, item in enumerate(data["skills"]):
            category = models.SkillCategory.objects.create(order=i, **tr("title", item["title"]), **tr("summary", item["summary"]))
            for k, skill in enumerate(item["skills"]):
                models.Skill.objects.create(category=category, order=k, **tr("name", skill["name"]), **tr("note", skill.get("note")))

        for i, item in enumerate(data["experience"]):
            job = models.Experience.objects.create(
                order=i,
                tech=", ".join(item["tech"]),
                **tr("company", item["company"]),
                **tr("role", item["role"]),
                **tr("period", item["period"]),
                **tr("location", item.get("location")),
                **tr("summary", item["summary"]),
            )
            for k, text in enumerate(item["responsibilities"]):
                models.Duty.objects.create(experience=job, order=k, **tr("text", text))
            for k, text in enumerate(item["achievements"]):
                models.Result.objects.create(experience=job, order=k, **tr("text", text))

        for i, item in enumerate(data["projects"]):
            project = models.Project(
                order=i,
                slug=item["slug"],
                year=item["year"],
                tech=", ".join(item["tech"]),
                live=item["live"],
                github=item["github"],
                tone=item["tone"],
                **tr("name", item["name"]),
                **tr("type", item["type"]),
                **tr("role", item["role"]),
                **tr("description", item["description"]),
            )
            cover = item.get("cover") or {}
            if cover.get("type") == "image":
                attach(project.cover, cover.get("src"))
                attach(project.cover_light, cover.get("srcLight"))
            elif cover.get("type") == "video":
                attach(project.video, cover.get("src"))
            project.save()
            for k, text in enumerate(item["story"]):
                models.ProjectParagraph.objects.create(project=project, order=k, **tr("text", text))
            for k, text in enumerate(item["features"]):
                models.ProjectFeature.objects.create(project=project, order=k, **tr("text", text))

        for i, item in enumerate(data["education"]):
            models.Education.objects.create(
                order=i, period=item["period"], **tr("title", item["title"]), **tr("place", item["place"]), **tr("note", item.get("note"))
            )
        for i, item in enumerate(data["certifications"]):
            models.Certificate.objects.create(
                order=i,
                period=item["period"],
                link=item.get("link", ""),
                **tr("title", item["title"]),
                **tr("place", item["place"]),
                **tr("note", item.get("note")),
            )
        for i, item in enumerate(data["achievements"]):
            models.Achievement.objects.create(order=i, year=item["year"], **tr("title", item["title"]), **tr("description", item["description"]))

        self.stdout.write(self.style.SUCCESS("Boshlang‘ich ma’lumotlar yozildi."))
