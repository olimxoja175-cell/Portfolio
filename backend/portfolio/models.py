"""
Portfolio content. Every text that visitors read exists in three languages:
`<name>_uz`, `<name>_en`, `<name>_ru`. Uzbek is the main one; when the English
or Russian version is left empty, the site shows the Uzbek text instead.
"""

from django.db import models

LANGS = (("uz", "o‘zbekcha"), ("en", "inglizcha"), ("ru", "ruscha"))


def tr(ns, name, label, *, long=False, required=True, max_length=200):
    """Adds the three language versions of one field to a model class body."""
    for code, lang in LANGS:
        options = {"verbose_name": f"{label} · {lang}", "blank": code != "uz" or not required}
        ns[f"{name}_{code}"] = models.TextField(**options) if long else models.CharField(max_length=max_length, **options)


def L(obj, name):
    """One translated field as {"uz": …, "en": …, "ru": …}, falling back to Uzbek."""
    uz = getattr(obj, f"{name}_uz")
    return {code: getattr(obj, f"{name}_{code}") or uz for code, _ in LANGS}


def split_list(value):
    return [item.strip() for item in value.replace("\n", ",").split(",") if item.strip()]


TECH_HELP = "Vergul bilan ajrating: React, TypeScript, Tailwind CSS"
ORDER_HELP = "Kichik raqam yuqorida turadi."


class Ordered(models.Model):
    order = models.PositiveIntegerField("Tartib", default=0, help_text=ORDER_HELP)

    class Meta:
        abstract = True
        ordering = ["order", "id"]


# ── Profile (single record) ─────────────────────────────────────────────


class Profile(models.Model):
    first_name = models.CharField("Ism", max_length=80)
    last_name = models.CharField("Familiya", max_length=80, blank=True)
    tr(locals(), "title", "Lavozim")
    tr(locals(), "intro", "Qisqa tanishtiruv", long=True)
    tr(locals(), "location", "Joylashuv")
    time_zone = models.CharField("Vaqt mintaqasi", max_length=60, default="Asia/Tashkent")
    available = models.BooleanField("Takliflarga ochiq", default=True)
    tr(locals(), "availability_text", "Holat matni")
    portrait = models.ImageField("Portret rasmi", upload_to="profile/", blank=True)
    cv_uz = models.FileField("CV · o‘zbekcha", upload_to="cv/", blank=True)
    cv_en = models.FileField("CV · inglizcha", upload_to="cv/", blank=True)
    cv_ru = models.FileField("CV · ruscha", upload_to="cv/", blank=True)
    site_url = models.URLField("Sayt manzili", default="https://example.com", help_text="Sayt internetga chiqqach, uning manzili (SEO uchun).")

    tr(locals(), "statement", "Katta shior", long=True)

    tr(locals(), "contact_heading", "Aloqa sarlavhasi")
    tr(locals(), "contact_message", "Aloqa matni", long=True)
    email = models.EmailField("Email")
    telegram = models.CharField("Telegram username", max_length=80, blank=True, help_text="@ belgisisiz")
    github = models.CharField("GitHub username", max_length=80, blank=True)
    linkedin = models.URLField("LinkedIn havolasi", blank=True)
    phone = models.CharField("Telefon", max_length=30, blank=True, help_text="Masalan: +998 90 123 45 67")

    class Meta:
        verbose_name = "Profil"
        verbose_name_plural = "Profil"

    def __str__(self):
        return f"{self.first_name} {self.last_name}".strip()

    def save(self, *args, **kwargs):
        self.pk = 1
        super().save(*args, **kwargs)


class AboutParagraph(Ordered):
    profile = models.ForeignKey(Profile, on_delete=models.CASCADE, related_name="paragraphs")
    tr(locals(), "text", "Matn", long=True)

    class Meta(Ordered.Meta):
        verbose_name = "xatboshi"
        verbose_name_plural = "“Men haqimda” matni"

    def __str__(self):
        return self.text_uz[:60]


class Principle(Ordered):
    profile = models.ForeignKey(Profile, on_delete=models.CASCADE, related_name="principles")
    tr(locals(), "title", "Sarlavha")
    tr(locals(), "text", "Izoh", long=True)

    class Meta(Ordered.Meta):
        verbose_name = "tamoyil"
        verbose_name_plural = "“Qanday ishlayman” tamoyillari"

    def __str__(self):
        return self.title_uz


class Interest(Ordered):
    profile = models.ForeignKey(Profile, on_delete=models.CASCADE, related_name="interests")
    tr(locals(), "name", "Nomi", max_length=80)

    class Meta(Ordered.Meta):
        verbose_name = "qiziqish"
        verbose_name_plural = "Qiziqishlar"

    def __str__(self):
        return self.name_uz


class SoftSkill(Ordered):
    profile = models.ForeignKey(Profile, on_delete=models.CASCADE, related_name="soft_skills")
    tr(locals(), "name", "Nomi", max_length=80)

    class Meta(Ordered.Meta):
        verbose_name = "ko‘nikma"
        verbose_name_plural = "Shaxsiy ko‘nikmalar"

    def __str__(self):
        return self.name_uz


# ── Skills ──────────────────────────────────────────────────────────────


class SkillCategory(Ordered):
    tr(locals(), "title", "Toifa nomi")
    tr(locals(), "summary", "Qisqa izoh", required=False)

    class Meta(Ordered.Meta):
        verbose_name = "ko‘nikmalar toifasi"
        verbose_name_plural = "Ko‘nikmalar"

    def __str__(self):
        return self.title_uz


class Skill(Ordered):
    category = models.ForeignKey(SkillCategory, on_delete=models.CASCADE, related_name="skills")
    tr(locals(), "name", "Nomi", max_length=80)
    tr(locals(), "note", "Izoh", required=False)

    class Meta(Ordered.Meta):
        verbose_name = "ko‘nikma"
        verbose_name_plural = "Ko‘nikmalar"

    def __str__(self):
        return self.name_uz


# ── Experience ──────────────────────────────────────────────────────────


class Experience(Ordered):
    tr(locals(), "company", "Kompaniya")
    website = models.URLField("Kompaniya sayti", blank=True, help_text="Masalan: https://upgrow.uz")
    tr(locals(), "role", "Lavozim")
    tr(locals(), "period", "Davr")
    tr(locals(), "location", "Joy", required=False)
    tr(locals(), "summary", "Umumiy tavsif", long=True)
    tech = models.CharField("Texnologiyalar", max_length=500, blank=True, help_text=TECH_HELP)

    class Meta(Ordered.Meta):
        verbose_name = "ish joyi"
        verbose_name_plural = "Ish tajribasi"

    def __str__(self):
        return f"{self.company_uz} · {self.role_uz}"


class Duty(Ordered):
    experience = models.ForeignKey(Experience, on_delete=models.CASCADE, related_name="duties")
    tr(locals(), "text", "Matn", max_length=400)

    class Meta(Ordered.Meta):
        verbose_name = "vazifa"
        verbose_name_plural = "Mas’uliyatlar"

    def __str__(self):
        return self.text_uz[:60]


class Result(Ordered):
    experience = models.ForeignKey(Experience, on_delete=models.CASCADE, related_name="results")
    tr(locals(), "text", "Matn", max_length=400)

    class Meta(Ordered.Meta):
        verbose_name = "natija"
        verbose_name_plural = "Natijalar"

    def __str__(self):
        return self.text_uz[:60]


# ── Projects ────────────────────────────────────────────────────────────


class Project(Ordered):
    slug = models.SlugField("Manzil (slug)", unique=True, help_text="Sahifa manzili: /work/<slug>. Faqat lotin harflari, raqam va chiziqcha.")
    is_published = models.BooleanField("Saytda ko‘rinsin", default=True)
    is_small = models.BooleanField("Kichik ish", default=False, help_text="Belgilansa, loyiha pastdagi «Kichik ishlar» qismida ixcham ko‘rinadi.")
    tr(locals(), "name", "Nomi")
    tr(locals(), "type", "Turi", max_length=80)
    year = models.CharField("Yil", max_length=20, blank=True)
    tr(locals(), "role", "Rolingiz", max_length=120)
    tr(locals(), "description", "Qisqa tavsif", long=True)
    tech = models.CharField("Texnologiyalar", max_length=500, blank=True, help_text=TECH_HELP)
    live = models.URLField("Jonli havola", blank=True)
    github = models.URLField("GitHub havolasi", blank=True)
    cover = models.ImageField("Rasm · tungi fon uchun", upload_to="projects/", blank=True)
    cover_light = models.ImageField(
        "Rasm · oq fon uchun", upload_to="projects/", blank=True, help_text="Bo‘sh qolsa, hamma joyda tungi rasm chiqadi."
    )
    video = models.FileField("Video (ixtiyoriy)", upload_to="projects/", blank=True, help_text="Qo‘yilsa, rasm o‘rniga video aylanadi.")
    tone = models.CharField("Rang", max_length=7, default="#2c4270", help_text="Rasm yo‘q bo‘lsa, muqova shu rangdan chiziladi. Masalan: #2c4270")

    class Meta(Ordered.Meta):
        verbose_name = "loyiha"
        verbose_name_plural = "Loyihalar"

    def __str__(self):
        return self.name_uz


class ProjectParagraph(Ordered):
    project = models.ForeignKey(Project, on_delete=models.CASCADE, related_name="paragraphs")
    tr(locals(), "text", "Matn", long=True)

    class Meta(Ordered.Meta):
        verbose_name = "xatboshi"
        verbose_name_plural = "Loyiha haqida batafsil"

    def __str__(self):
        return self.text_uz[:60]


class ProjectFeature(Ordered):
    project = models.ForeignKey(Project, on_delete=models.CASCADE, related_name="features")
    tr(locals(), "text", "Matn", max_length=400)

    class Meta(Ordered.Meta):
        verbose_name = "imkoniyat"
        verbose_name_plural = "Imkoniyatlar"

    def __str__(self):
        return self.text_uz[:60]


# ── Education, certificates, achievements ───────────────────────────────


class Education(Ordered):
    tr(locals(), "title", "Yo‘nalish")
    tr(locals(), "place", "O‘quv joyi")
    period = models.CharField("Davr", max_length=40)
    tr(locals(), "note", "Izoh", required=False)

    class Meta(Ordered.Meta):
        verbose_name = "ta’lim"
        verbose_name_plural = "Ta’lim"

    def __str__(self):
        return self.title_uz


class Certificate(Ordered):
    tr(locals(), "title", "Sertifikat nomi")
    tr(locals(), "place", "Kim bergan")
    period = models.CharField("Yil", max_length=40)
    tr(locals(), "note", "Izoh", required=False)
    image = models.ImageField("Sertifikat rasmi", upload_to="certificates/", blank=True)
    link = models.URLField("Tekshirish havolasi", blank=True)

    class Meta(Ordered.Meta):
        verbose_name = "sertifikat"
        verbose_name_plural = "Sertifikatlar"

    def __str__(self):
        return self.title_uz


class Achievement(Ordered):
    tr(locals(), "title", "Yutuq")
    year = models.CharField("Yil", max_length=20)
    tr(locals(), "description", "Tavsif", long=True)

    class Meta(Ordered.Meta):
        verbose_name = "yutuq"
        verbose_name_plural = "Yutuqlar"

    def __str__(self):
        return self.title_uz
