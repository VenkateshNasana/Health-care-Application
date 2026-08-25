from django.urls import path
from patients.views import PatientProfileView, DoctorListView, DoctorDetailView

urlpatterns = [
    path('me/', PatientProfileView.as_view(), name='patient-me'),
    path('doctors/', DoctorListView.as_view(), name='doctor-list'),
    path('doctors/<int:pk>/', DoctorDetailView.as_view(), name='doctor-detail'),
]
