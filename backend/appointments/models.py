from django.db import models

from doctors.models import DoctorProfile
from patients.models import PatientProfile


class Appointment(models.Model):
    class Status(models.TextChoices):
        UPCOMING = 'UPCOMING', 'Upcoming'
        CONFIRMED = 'CONFIRMED', 'Confirmed'
        COMPLETED = 'COMPLETED', 'Completed'
        CANCELLED = 'CANCELLED', 'Cancelled'
        RESCHEDULED = 'RESCHEDULED', 'Rescheduled'
        MISSED = 'MISSED', 'Missed'

    patient = models.ForeignKey(
        PatientProfile,
        on_delete=models.CASCADE,
        related_name='appointments'
    )
    doctor = models.ForeignKey(
        DoctorProfile,
        on_delete=models.CASCADE,
        related_name='appointments'
    )
    appointment_date = models.DateField()
    appointment_time = models.TimeField()
    status = models.CharField(
        max_length=15,
        choices=Status.choices,
        default=Status.UPCOMING
    )
    reason = models.TextField(blank=True, null=True)
    notes = models.TextField(blank=True, null=True)
    created_at = models.DateTimeField(auto_now_add=True)
    updated_at = models.DateTimeField(auto_now=True)
    cancelled_at = models.DateTimeField(blank=True, null=True)
    rescheduled_at = models.DateTimeField(blank=True, null=True)

    class Meta:
        db_table = 'appointments_appointment'
        verbose_name = 'Appointment'
        verbose_name_plural = 'Appointments'
        unique_together = ['patient', 'doctor', 'appointment_date', 'appointment_time']
        ordering = ['-appointment_date', '-appointment_time']
        indexes = [
            models.Index(fields=['patient']),
            models.Index(fields=['doctor']),
            models.Index(fields=['appointment_date']),
            models.Index(fields=['status']),
            models.Index(fields=['patient', 'doctor']),
        ]

    def __str__(self):
        return f"Appointment: {self.patient} with {self.doctor} on {self.appointment_date} at {self.appointment_time}"
