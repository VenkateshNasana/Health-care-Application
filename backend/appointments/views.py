from rest_framework import generics, permissions, status, serializers
from rest_framework.viewsets import ModelViewSet
from rest_framework.decorators import action
from rest_framework.response import Response
from appointments.models import Appointment
from appointments.serializers import AppointmentSerializer
from accounts.models import User
from doctors.models import DoctorProfile
from patients.models import PatientProfile
from appointments.services import get_doctor_availability, book_appointment, cancel_appointment
from accounts.permissions import IsAdmin, IsDoctor, IsPatient, IsOwnerOrAdmin
from django.utils.dateparse import parse_date
import datetime


class AppointmentViewSet(ModelViewSet):
    serializer_class = AppointmentSerializer
    permission_classes = [permissions.IsAuthenticated]

    def get_queryset(self):
        user = self.request.user
        if user.role == 'ADMIN':
            return Appointment.objects.all()
        elif user.role == 'DOCTOR':
            return Appointment.objects.filter(doctor__user=user)
        else:
            return Appointment.objects.filter(patient__user=user)

    def perform_create(self, serializer):
        doctor_id = self.request.data.get('doctor')
        appointment_date = self.request.data.get('appointment_date')
        appointment_time = self.request.data.get('appointment_time')
        reason = self.request.data.get('reason', '')
        try:
            appointment = book_appointment(self.request.user, doctor_id, appointment_date, appointment_time, reason)
            serializer.instance = appointment
        except Exception as e:
            raise serializers.ValidationError({"detail": str(e)})

    @action(detail=False, methods=['get'], url_path='available-slots')
    def available_slots(self, request):
        doctor_id = request.query_params.get('doctor_id')
        date = request.query_params.get('date')
        if not doctor_id or not date:
            return Response({"detail": "doctor_id and date are required."}, status=status.HTTP_400_BAD_REQUEST)
        try:
            availabilities = get_doctor_availability(doctor_id, date)
        except Exception as e:
            return Response({"detail": str(e)}, status=status.HTTP_404_NOT_FOUND)

        slots = []
        for avail in availabilities:
            current = datetime.datetime.combine(datetime.date.today(), avail.start_time)
            end = datetime.datetime.combine(datetime.date.today(), avail.end_time)
            while current < end:
                slot_time = current.time()
                slots.append(slot_time.strftime('%H:%M'))
                current += datetime.timedelta(minutes=30)
        return Response({"slots": slots})

    @action(detail=True, methods=['patch'])
    def cancel(self, request, pk=None):
        appointment = self.get_object()
        try:
            cancel_appointment(pk, request.user)
        except Exception as e:
            return Response({"detail": str(e)}, status=status.HTTP_400_BAD_REQUEST)
        return Response({"detail": "Appointment cancelled."}, status=status.HTTP_200_OK)
