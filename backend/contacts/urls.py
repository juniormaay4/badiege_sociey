from django.urls import path

from . import views

urlpatterns = [
    path("contacts/", views.ContactCreation.as_view(), name="contacts"),
]
