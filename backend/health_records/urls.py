from django.urls import path
from rest_framework.routers import DefaultRouter
from . import views

router = DefaultRouter()
router.register(r"", views.Health_recordsViewSet, basename="health_records")

urlpatterns = router.urls
