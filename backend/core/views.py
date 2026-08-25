from rest_framework import permissions, generics, status
from rest_framework.response import Response
from rest_framework.views import APIView
from django.db.models import Count, Sum, Avg, Q
from django.utils import timezone
from datetime import timedelta
from accounts.models import User
from patients.models import PatientProfile
from doctors.models import DoctorProfile, Specialization
from appointments.models import Appointment
from reports.models import MedicalReport
from feedback.models import Feedback
from audit.models import AuditLog


class DashboardStatsView(APIView):
    permission_classes = [permissions.IsAuthenticated]

    def get(self, request):
        if request.user.role != 'ADMIN':
            return Response({'detail': 'Permission denied.'}, status=status.HTTP_403_FORBIDDEN)

        total_patients = PatientProfile.objects.count()
        total_doctors = DoctorProfile.objects.count()
        total_appointments = Appointment.objects.count()
        completed_appointments = Appointment.objects.filter(status='COMPLETED').count()
        cancelled_appointments = Appointment.objects.filter(status='CANCELLED').count()
        pending_followups = 0

        stats = {
            'total_patients': total_patients,
            'total_doctors': total_doctors,
            'total_appointments': total_appointments,
            'completed_appointments': completed_appointments,
            'cancelled_appointments': cancelled_appointments,
            'pending_followups': pending_followups,
        }
        return Response(stats)


class UserListView(generics.ListAPIView):
    from accounts.serializers import UserSerializer
    serializer_class = UserSerializer
    permission_classes = [permissions.IsAuthenticated]

    def get_queryset(self):
        if self.request.user.role != 'ADMIN':
            return User.objects.none()
        return User.objects.all().order_by('-created_at')


class UserUpdateView(generics.UpdateAPIView):
    from accounts.serializers import UserSerializer
    serializer_class = UserSerializer
    permission_classes = [permissions.IsAuthenticated]
    queryset = User.objects.all()

    def get_object(self):
        obj = super().get_object()
        if self.request.user.role != 'ADMIN':
            self.permission_denied(self.request, message='Permission denied.')
        return obj


class DoctorListView(generics.ListAPIView):
    from doctors.serializers import DoctorSerializer
    serializer_class = DoctorSerializer
    permission_classes = [permissions.IsAuthenticated]

    def get_queryset(self):
        if self.request.user.role != 'ADMIN':
            return DoctorProfile.objects.none()
        return DoctorProfile.objects.all().order_by('-created_at')


class DoctorCreateView(generics.CreateAPIView):
    from doctors.serializers import DoctorSerializer
    serializer_class = DoctorSerializer
    permission_classes = [permissions.IsAuthenticated]

    def perform_create(self, serializer):
        if self.request.user.role != 'ADMIN':
            self.permission_denied(self.request, message='Permission denied.')
        serializer.save()


class DoctorUpdateView(generics.UpdateAPIView):
    from doctors.serializers import DoctorSerializer
    serializer_class = DoctorSerializer
    permission_classes = [permissions.IsAuthenticated]
    queryset = DoctorProfile.objects.all()

    def get_object(self):
        obj = super().get_object()
        if self.request.user.role != 'ADMIN':
            self.permission_denied(self.request, message='Permission denied.')
        return obj


class SpecializationListView(generics.ListAPIView):
    from doctors.serializers import SpecializationSerializer
    serializer_class = SpecializationSerializer
    permission_classes = [permissions.IsAuthenticated]

    def get_queryset(self):
        if self.request.user.role != 'ADMIN':
            return Specialization.objects.none()
        return Specialization.objects.all().order_by('name')


class SpecializationCreateView(generics.CreateAPIView):
    from doctors.serializers import SpecializationSerializer
    serializer_class = SpecializationSerializer
    permission_classes = [permissions.IsAuthenticated]

    def perform_create(self, serializer):
        if self.request.user.role != 'ADMIN':
            self.permission_denied(self.request, message='Permission denied.')
        serializer.save()


class SpecializationUpdateView(generics.UpdateAPIView):
    from doctors.serializers import SpecializationSerializer
    serializer_class = SpecializationSerializer
    permission_classes = [permissions.IsAuthenticated]
    queryset = Specialization.objects.all()

    def get_object(self):
        obj = super().get_object()
        if self.request.user.role != 'ADMIN':
            self.permission_denied(self.request, message='Permission denied.')
        return obj


class SpecializationDeleteView(generics.DestroyAPIView):
    from doctors.serializers import SpecializationSerializer
    serializer_class = SpecializationSerializer
    permission_classes = [permissions.IsAuthenticated]
    queryset = Specialization.objects.all()

    def get_object(self):
        obj = super().get_object()
        if self.request.user.role != 'ADMIN':
            self.permission_denied(self.request, message='Permission denied.')
        return obj


class AppointmentListView(generics.ListAPIView):
    from appointments.serializers import AppointmentSerializer
    serializer_class = AppointmentSerializer
    permission_classes = [permissions.IsAuthenticated]

    def get_queryset(self):
        if self.request.user.role != 'ADMIN':
            return Appointment.objects.none()
        return Appointment.objects.all().order_by('-created_at')


class ReportListView(generics.ListAPIView):
    from reports.serializers import ReportSerializer
    serializer_class = ReportSerializer
    permission_classes = [permissions.IsAuthenticated]

    def get_queryset(self):
        if self.request.user.role != 'ADMIN':
            return MedicalReport.objects.none()
        return MedicalReport.objects.all().order_by('-created_at')


class FeedbackListView(generics.ListAPIView):
    from feedback.serializers import FeedbackSerializer
    serializer_class = FeedbackSerializer
    permission_classes = [permissions.IsAuthenticated]

    def get_queryset(self):
        if self.request.user.role != 'ADMIN':
            return Feedback.objects.none()
        return Feedback.objects.all().order_by('-created_at')


class AnalyticsView(APIView):
    permission_classes = [permissions.IsAuthenticated]

    def get(self, request):
        if request.user.role != 'ADMIN':
            return Response({'detail': 'Permission denied.'}, status=status.HTTP_403_FORBIDDEN)

        today = timezone.now().date()
        month_start = today.replace(day=1)

        appointments_this_month = Appointment.objects.filter(created_at__date__gte=month_start).count()
        appointments_by_status = Appointment.objects.filter(created_at__date__gte=month_start).values('status').annotate(count=Count('id'))
        doctor_workload = DoctorProfile.objects.annotate(appointment_count=Count('appointments')).order_by('-appointment_count')[:10]

        analytics = {
            'appointments_this_month': appointments_this_month,
            'appointments_by_status': list(appointments_by_status),
            'doctor_workload': [
                {'doctor_name': str(d.user), 'appointment_count': d.appointment_count}
                for d in doctor_workload
            ],
        }
        return Response(analytics)
