from django.urls import path

from . import views

urlpatterns = [
    path("checkout/", views.Checkout.as_view(), name="checkout"),
    path("webhook/", views.webhook_stripe, name="webhook-stripe"),
    path("commandes/<str:session_id>/", views.CommandeStatut.as_view(), name="commande-statut"),
]
