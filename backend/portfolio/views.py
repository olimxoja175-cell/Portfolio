from django.http import JsonResponse

from .models import (
    Achievement,
    Certificate,
    Education,
    Experience,
    L,
    Profile,
    Project,
    SkillCategory,
    split_list,
)


def media(field):
    return field.url if field else ""


def same(obj, name):
    """A plain string when all three languages match, otherwise the translated object."""
    value = L(obj, name)
    return value["uz"] if len(set(value.values())) == 1 else value


def content(request):
    """Everything the site shows, in the shape the front end expects (see src/data/site.ts)."""
    profile = Profile.objects.first()
    if profile is None:
        return JsonResponse({"error": "empty"}, status=404)

    def cover(project):
        if project.video:
            return {"type": "video", "src": project.video.url}
        if project.cover or project.cover_light:
            dark = media(project.cover) or media(project.cover_light)
            return {"type": "image", "src": dark, "srcLight": media(project.cover_light) or dark}
        return None

    data = {
        "profile": {
            "firstName": profile.first_name,
            "lastName": profile.last_name,
            "title": L(profile, "title"),
            "intro": L(profile, "intro"),
            "location": L(profile, "location"),
            "timeZone": profile.time_zone,
            "available": profile.available,
            "availabilityText": L(profile, "availability_text"),
            "portrait": media(profile.portrait),
            "cv": {
                "uz": media(profile.cv_uz),
                "en": media(profile.cv_en) or media(profile.cv_uz),
                "ru": media(profile.cv_ru) or media(profile.cv_uz),
            },
            "url": profile.site_url.rstrip("/"),
        },
        "about": {
            "statement": L(profile, "statement"),
            "paragraphs": [L(p, "text") for p in profile.paragraphs.all()],
            "philosophy": [{"title": L(p, "title"), "text": L(p, "text")} for p in profile.principles.all()],
            "interests": [L(i, "name") for i in profile.interests.all()],
            "softSkills": [L(s, "name") for s in profile.soft_skills.all()],
        },
        "skills": [
            {
                "title": L(category, "title"),
                "summary": L(category, "summary"),
                "skills": [
                    {"name": same(skill, "name"), **({"note": L(skill, "note")} if skill.note_uz else {})}
                    for skill in category.skills.all()
                ],
            }
            for category in SkillCategory.objects.prefetch_related("skills")
        ],
        "experience": [
            {
                "company": L(job, "company"),
                **({"website": job.website} if job.website else {}),
                "role": L(job, "role"),
                "period": L(job, "period"),
                **({"location": L(job, "location")} if job.location_uz else {}),
                "summary": L(job, "summary"),
                "responsibilities": [L(d, "text") for d in job.duties.all()],
                "achievements": [L(r, "text") for r in job.results.all()],
                "tech": split_list(job.tech),
            }
            for job in Experience.objects.prefetch_related("duties", "results")
        ],
        "projects": [
            {
                "slug": project.slug,
                "name": L(project, "name"),
                "type": L(project, "type"),
                "year": project.year,
                "role": L(project, "role"),
                "description": L(project, "description"),
                "story": [L(p, "text") for p in project.paragraphs.all()],
                "features": [L(f, "text") for f in project.features.all()],
                "tech": split_list(project.tech),
                "github": project.github,
                "live": project.live,
                **({"cover": cover(project)} if cover(project) else {}),
                "tone": project.tone,
                **({"small": True} if project.is_small else {}),
            }
            for project in Project.objects.filter(is_published=True).prefetch_related("paragraphs", "features")
        ],
        "education": [
            {
                "title": L(item, "title"),
                "place": L(item, "place"),
                "period": item.period,
                **({"note": L(item, "note")} if item.note_uz else {}),
            }
            for item in Education.objects.all()
        ],
        "certifications": [
            {
                "title": L(item, "title"),
                "place": L(item, "place"),
                "period": item.period,
                **({"note": L(item, "note")} if item.note_uz else {}),
                "image": media(item.image),
                "link": item.link,
            }
            for item in Certificate.objects.all()
        ],
        "achievements": [
            {"title": L(item, "title"), "year": item.year, "description": L(item, "description")}
            for item in Achievement.objects.all()
        ],
        "contact": {
            "heading": L(profile, "contact_heading"),
            "message": L(profile, "contact_message"),
            "email": profile.email,
            "telegram": {"label": f"@{profile.telegram}", "href": f"https://t.me/{profile.telegram}"} if profile.telegram else None,
            "github": {"label": profile.github, "href": f"https://github.com/{profile.github}"} if profile.github else None,
            "linkedin": {
                "label": profile.linkedin.rstrip("/").rsplit("/", 1)[-1].rsplit("-", 1)[0] or "LinkedIn",
                "href": profile.linkedin,
            }
            if profile.linkedin
            else None,
            "phone": {"label": profile.phone, "href": "tel:" + "".join(c for c in profile.phone if c.isdigit() or c == "+")}
            if profile.phone
            else None,
        },
    }
    return JsonResponse(data, json_dumps_params={"ensure_ascii": False})
