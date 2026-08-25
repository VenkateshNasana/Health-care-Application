from django.urls import path
from rest_framework.routers import DefaultRouter
from . import views

router = DefaultRouter()
router.register(r"", views.Appointments_extendedViewSet, basename="appointments_extended")

urlpatterns = router.urls
