from django.conf import settings
from django.conf.urls.static import static
from django.contrib import admin
from django.urls import include, path

admin.site.site_header = "Badiege Society : administration"
admin.site.site_title = "Badiege Society"
admin.site.index_title = "Gestion du site"

urlpatterns = [
    path("admin/", admin.site.urls),
    path("api/", include("contenus.urls")),
    path("api/", include("contacts.urls")),
    path("api/paiements/", include("paiements.urls")),
]

if settings.DEBUG:
    urlpatterns += static(settings.MEDIA_URL, document_root=settings.MEDIA_ROOT)
