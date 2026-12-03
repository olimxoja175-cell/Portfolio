from django.conf import settings
from django.contrib import admin
from django.urls import path, re_path
from django.views.static import serve

from portfolio.views import content

urlpatterns = [
    path("admin/", admin.site.urls),
    path("api/content/", content),
    # Uploaded pictures and CV files. The site reaches them through its own /media address.
    re_path(r"^media/(?P<path>.*)$", serve, {"document_root": settings.MEDIA_ROOT}),
]

if not settings.DEBUG:
    # On the server the admin is only opened from this computer, so Django hands out its own styles
    # (collected with `manage.py collectstatic`). With DEBUG on, runserver does this by itself.
    urlpatterns.append(re_path(r"^django-static/(?P<path>.*)$", serve, {"document_root": settings.STATIC_ROOT}))
