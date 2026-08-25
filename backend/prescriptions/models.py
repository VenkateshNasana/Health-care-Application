from django.db import models

from doctors.models import DoctorProfile
from patients.models import PatientProfile


class Prescription(models.Model):
    patient = models.ForeignKey(
        PatientProfile,
        on_delete=models.CASCADE,
        related_name='prescriptions'
    )
    doctor = models.ForeignKey(
        DoctorProfile,
        on_delete=models.CASCADE,
        related_name='prescriptions'
    )
    appointment = models.ForeignKey(
        'appointments.Appointment',
        on_delete=models.SET_NULL,
        null=True,
        blank=True,
        related_name='prescriptions'
    )
    notes = models.TextField(blank=True, null=True)
    created_at = models.DateTimeField(auto_now_add=True)
    updated_at = models.DateTimeField(auto_now=True)

    class Meta:
        db_table = 'prescriptions_prescription'
        verbose_name = 'Prescription'
        verbose_name_plural = 'Prescriptions'
        ordering = ['-created_at']
        indexes = [
            models.Index(fields=['patient']),
            models.Index(fields=['doctor']),
            models.Index(fields=['appointment']),
            models.Index(fields=['created_at']),
        ]

    def __str__(self):
        return f"Prescription for {self.patient} by {self.doctor} on {self.created_at.date()}"


class PrescriptionItem(models.Model):
    class Frequency(models.TextChoices):
        ONCE_DAILY = 'ONCE_DAILY', 'Once Daily'
        TWICE_DAILY = 'TWICE_DAILY', 'Twice Daily'
        THRICE_DAILY = 'THRICE_DAILY', 'Thrice Daily'
        FOUR_TIMES = 'FOUR_TIMES', 'Four Times Daily'
        AS_NEEDED = 'AS_NEEDED', 'As Needed'
        BEDTIME = 'BEDTIME', 'At Bedtime'
        WEEKLY = 'WEEKLY', 'Weekly'

    prescription = models.ForeignKey(
        Prescription,
        on_delete=models.CASCADE,
        related_name='items'
    )
    medicine_name = models.CharField(max_length=255)
    dosage = models.CharField(max_length=50, help_text='e.g., 500mg, 10ml')
    frequency = models.CharField(max_length=15, choices=Frequency.choices)
    duration = models.CharField(max_length=50, help_text='e.g., 7 days, 2 weeks')
    instructions = models.TextField(blank=True, null=True)
    created_at = models.DateTimeField(auto_now_add=True)

    class Meta:
        db_table = 'prescriptions_prescriptionitem'
        verbose_name = 'Prescription Item'
        verbose_name_plural = 'Prescription Items'
        ordering = ['medicine_name']
        indexes = [
            models.Index(fields=['prescription']),
            models.Index(fields=['medicine_name']),
        ]

    def __str__(self):
        return f"{self.medicine_name} - {self.dosage} ({self.get_frequency_display()})"
