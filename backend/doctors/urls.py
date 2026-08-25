from django.urls import path
from doctors.views import DoctorListView, DoctorDetailView, DoctorMeView, DoctorAvailabilityView

urlpatterns = [
    path('', DoctorListView.as_view(), name='doctor-list'),
    path('<int:pk>/', DoctorDetailView.as_view(), name='doctor-detail'),
    path('me/', DoctorMeView.as_view(), name='doctor-me'),
    path('<int:pk>/availability/', DoctorAvailabilityView.as_view(), name='doctor-availability'),
]
