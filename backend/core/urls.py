from django.urls import path, include
from core.views import (
    DashboardStatsView,
    UserListView, UserUpdateView,
    DoctorListView, DoctorCreateView, DoctorUpdateView,
    SpecializationListView, SpecializationCreateView, SpecializationUpdateView, SpecializationDeleteView,
    AppointmentListView,
    ReportListView,
    FeedbackListView,
    AnalyticsView,
)

urlpatterns = [
    path('dashboard/', DashboardStatsView.as_view(), name='core-dashboard'),
    path('users/', UserListView.as_view(), name='core-user-list'),
    path('users/<int:pk>/', UserUpdateView.as_view(), name='core-user-update'),
    path('doctors/', DoctorListView.as_view(), name='core-doctor-list'),
    path('doctors/create/', DoctorCreateView.as_view(), name='core-doctor-create'),
    path('doctors/<int:pk>/', DoctorUpdateView.as_view(), name='core-doctor-update'),
    path('specializations/', SpecializationListView.as_view(), name='core-specialization-list'),
    path('specializations/create/', SpecializationCreateView.as_view(), name='core-specialization-create'),
    path('specializations/<int:pk>/', SpecializationUpdateView.as_view(), name='core-specialization-update'),
    path('specializations/<int:pk>/delete/', SpecializationDeleteView.as_view(), name='core-specialization-delete'),
    path('appointments/', AppointmentListView.as_view(), name='core-appointment-list'),
    path('reports/', ReportListView.as_view(), name='core-report-list'),
    path('feedback/', FeedbackListView.as_view(), name='core-feedback-list'),
    path('analytics/', AnalyticsView.as_view(), name='core-analytics'),
]
