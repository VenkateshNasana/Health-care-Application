import os

from django.conf import settings
from django.core.validators import FileExtensionValidator
from django.db import models

from patients.models import PatientProfile


def report_file_path(instance, filename):
    return f"reports/{instance.patient.user.id}/{instance.report_type}/{filename}"


def validate_file_size(value):
    max_size = 10 * 1024 * 1024
    if value.size > max_size:
        from django.core.exceptions import ValidationError
        raise ValidationError(f'File size exceeds maximum allowed size of 10MB.')


class MedicalReport(models.Model):
    class ReportType(models.TextChoices):
        BLOOD_TEST = 'BLOOD_TEST', 'Blood Test'
        X_RAY = 'X_RAY', 'X-Ray'
        MRI = 'MRI', 'MRI'
        CT_SCAN = 'CT_SCAN', 'CT Scan'
        ULTRASOUND = 'ULTRASOUND', 'Ultrasound'
        ECG = 'ECG', 'ECG'
        PATHOLOGY = 'PATHOLOGY', 'Pathology'
        PRESCRIPTION_DOC = 'PRESCRIPTION_DOC', 'Prescription Document'
        OTHER = 'OTHER', 'Other'

    patient = models.ForeignKey(
        PatientProfile,
        on_delete=models.CASCADE,
        related_name='reports'
    )
    uploaded_by = models.ForeignKey(
        settings.AUTH_USER_MODEL,
        on_delete=models.SET_NULL,
        null=True,
        related_name='uploaded_reports'
    )
    title = models.CharField(max_length=255)
    report_type = models.CharField(max_length=20, choices=ReportType.choices)
    file = models.FileField(
        upload_to=report_file_path,
        validators=[
            FileExtensionValidator(allowed_extensions=['pdf', 'jpg', 'jpeg', 'png', 'dcm']),
            validate_file_size
        ]
    )
    file_size = models.PositiveIntegerField(editable=False, help_text='File size in bytes')
    file_type = models.CharField(max_length=50, editable=False)
    description = models.TextField(blank=True, null=True)
    created_at = models.DateTimeField(auto_now_add=True)
    updated_at = models.DateTimeField(auto_now=True)

    class Meta:
        db_table = 'reports_medicalreport'
        verbose_name = 'Medical Report'
        verbose_name_plural = 'Medical Reports'
        ordering = ['-created_at']
        indexes = [
            models.Index(fields=['patient']),
            models.Index(fields=['report_type']),
            models.Index(fields=['created_at']),
        ]

    def save(self, *args, **kwargs):
        if self.file and hasattr(self.file, 'size'):
            self.file_size = self.file.size
            self.file_type = os.path.splitext(self.file.name)[1].lower()
        super().save(*args, **kwargs)

    def __str__(self):
        return f"{self.title} ({self.get_report_type_display()}) - {self.patient}"
