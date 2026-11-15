from django.urls import path

from . import views

urlpatterns = [
    path("offres/", views.OffreListe.as_view(), name="offres"),
    path("fondatrice/", views.FondatriceDetail.as_view(), name="fondatrice"),
    path("temoignages/", views.TemoignageListe.as_view(), name="temoignages"),
    path("faq/", views.FaqListe.as_view(), name="faq"),
]
