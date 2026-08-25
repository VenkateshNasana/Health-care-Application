from django.db import transaction
from django.core.exceptions import ValidationError as DjangoValidationError
from appointments.models import Appointment
from doctors.models import DoctorProfile, DoctorAvailability
from patients.models import PatientProfile
from datetime import datetime, timedelta


def get_doctor_availability(doctor_id, date):
    doctor = DoctorProfile.objects.get(id=doctor_id, is_available=True)
    date_obj = datetime.strptime(date, '%Y-%m-%d').date()
    availabilities = DoctorAvailability.objects.filter(
        doctor=doctor,
        date=date_obj,
        is_available=True
    )
    return availabilities


def book_appointment(user, doctor_id, date, time, reason=''):
    doctor = DoctorProfile.objects.get(id=doctor_id, is_available=True)
    patient = PatientProfile.objects.get(user=user)
    date_obj = datetime.strptime(date, '%Y-%m-%d').date()
    if len(time) == 8:
        appointment_time = datetime.strptime(time, '%H:%M:%S').time()
    else:
        appointment_time = datetime.strptime(time, '%H:%M').time()

    availabilities = DoctorAvailability.objects.filter(
        doctor=doctor,
        date=date_obj,
        is_available=True,
        start_time__lte=appointment_time,
        end_time__gt=appointment_time
    )

    if not availabilities.exists():
        raise DjangoValidationError("Selected time slot is not available.")

    appointment = Appointment.objects.create(
        patient=patient,
        doctor=doctor,
        appointment_date=date_obj,
        appointment_time=appointment_time,
        reason=reason
    )
    return appointment


def cancel_appointment(appointment_id, user):
    appointment = Appointment.objects.get(id=appointment_id)
    if user.role == 'PATIENT' and appointment.patient.user != user:
        raise DjangoValidationError("You can only cancel your own appointments.")
    if user.role == 'DOCTOR' and appointment.doctor.user != user:
        raise DjangoValidationError("You can only cancel your own appointments.")
    if appointment.status not in ['UPCOMING', 'CONFIRMED']:
        raise DjangoValidationError("Cannot cancel this appointment.")
    appointment.status = 'CANCELLED'
    from django.utils import timezone
    appointment.cancelled_at = timezone.now()
    appointment.save()
    return appointment
