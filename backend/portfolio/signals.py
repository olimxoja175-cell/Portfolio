"""Tells the website to drop its cached copy whenever something is saved in the admin."""

import json
import threading
import urllib.request

from django.conf import settings
from django.db import transaction
from django.db.models.signals import post_delete, post_save
from django.dispatch import receiver

_pending = threading.Event()


def _ping():
    _pending.clear()
    request = urllib.request.Request(
        settings.SITE_URL.rstrip("/") + "/api/revalidate",
        data=json.dumps({"secret": settings.REVALIDATE_SECRET}).encode(),
        headers={"Content-Type": "application/json"},
    )
    try:
        urllib.request.urlopen(request, timeout=3).close()
    except Exception:
        pass  # The site is not running; it will read fresh data when it starts.


def _schedule():
    # One save in the admin touches many rows; a single ping covers them all.
    if not _pending.is_set():
        _pending.set()
        threading.Timer(0.4, _ping).start()


@receiver([post_save, post_delete])
def content_changed(sender, **kwargs):
    if sender._meta.app_label == "portfolio" and not kwargs.get("raw"):
        transaction.on_commit(_schedule)
