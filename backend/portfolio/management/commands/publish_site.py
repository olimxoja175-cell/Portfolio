"""
Copies everything from the admin into the site's own files, so the site can be
hosted where the admin does not run (Vercel):

  * the content        -> src/data/published.json
  * pictures and files -> public/media/

With --push the result is committed and sent to GitHub; Vercel then rebuilds
the site by itself.

    python manage.py publish_site --push
    python manage.py publish_site --to C:\\path\\to\\the\\git\\copy --push
"""

import json
import shutil
import subprocess
from pathlib import Path

from django.conf import settings
from django.core.management.base import BaseCommand, CommandError

from portfolio.views import content


class Command(BaseCommand):
    help = "Admindagi ma’lumot va rasmlarni sayt fayllariga ko‘chiradi (Vercel uchun)."

    def add_arguments(self, parser):
        parser.add_argument("--to", default=str(settings.BASE_DIR.parent), help="Sayt loyihasi papkasi (git nusxasi).")
        parser.add_argument("--push", action="store_true", help="O‘zgarishlarni GitHub’ga yuborish.")

    def handle(self, *args, **options):
        project = Path(options["to"]).resolve()
        if not (project / "src" / "data").is_dir():
            raise CommandError(f"{project} sayt loyihasiga o‘xshamaydi (src/data topilmadi).")

        response = content(None)
        if response.status_code != 200:
            raise CommandError("Bazada profil yo‘q — avval admin panelni to‘ldiring.")
        data = json.loads(response.content)
        # The public address differs per host; the site fills it in itself.
        data["profile"]["url"] = ""
        target = project / "src" / "data" / "published.json"
        target.write_text(json.dumps(data, ensure_ascii=False, indent=2) + "\n", encoding="utf-8")
        self.stdout.write(f"Ma’lumot: {target}")

        media = project / "public" / "media"
        if media.exists():
            shutil.rmtree(media)
        if Path(settings.MEDIA_ROOT).is_dir():
            shutil.copytree(settings.MEDIA_ROOT, media)
        count = sum(1 for item in media.rglob("*") if item.is_file()) if media.exists() else 0
        self.stdout.write(f"Rasm va fayllar: {count} ta -> {media}")

        if not options["push"]:
            return

        def git(*arguments, check=True):
            return subprocess.run(["git", *arguments], cwd=project, check=check, capture_output=True, text=True, encoding="utf-8")

        git("add", "src/data/published.json", "public/media")
        if git("diff", "--cached", "--quiet", check=False).returncode == 0:
            self.stdout.write("O‘zgarish yo‘q — yuboradigan narsa topilmadi.")
            return
        git("commit", "-m", "Sayt ma'lumotlari yangilandi")
        pushed = git("push", check=False)
        if pushed.returncode != 0:
            raise CommandError("GitHub’ga yuborib bo‘lmadi:\n" + pushed.stderr)
        self.stdout.write(self.style.SUCCESS("GitHub’ga yuborildi. Vercel saytni 1–2 daqiqada yangilaydi."))
