from django.db import models
from django.conf import settings
from datetime import datetime, timedelta

class TelemedicineSession(models.Model):
    SESSION_TYPES = (
        ('VIDEO', 'Video Consultation'),
        ('AUDIO', 'Audio Consultation'),
        ('CHAT', 'Text Consultation'),
        ('FOLLOW_UP', 'Follow-up'),
        ('SECOND_OPINION', 'Second Opinion'),
    )

    STATUS_CHOICES = (
        ('SCHEDULED', 'Scheduled'),
        ('IN_PROGRESS', 'In Progress'),
        ('COMPLETED', 'Completed'),
        ('CANCELLED', 'Cancelled'),
        ('NO_SHOW', 'No Show'),
        ('RESCHEDULED', 'Rescheduled'),
    )

    patient = models.ForeignKey(settings.AUTH_USER_MODEL, on_delete=models.CASCADE, related_name='telemedicine_sessions')
    doctor = models.ForeignKey(settings.AUTH_USER_MODEL, on_delete=models.CASCADE, related_name='telemedicine_sessions_as_doctor')
    session_type = models.CharField(max_length=20, choices=SESSION_TYPES)
    status = models.CharField(max_length=20, choices=STATUS_CHOICES, default='SCHEDULED')
    scheduled_at = models.DateTimeField()
    started_at = models.DateTimeField(null=True, blank=True)
    ended_at = models.DateTimeField(null=True, blank=True)
    duration_minutes = models.PositiveIntegerField(default=0)
    session_url = models.URLField(blank=True)
    recording_url = models.URLField(blank=True)
    notes = models.TextField(blank=True)
    diagnosis = models.TextField(blank=True)
    prescription = models.TextField(blank=True)
    follow_up_required = models.BooleanField(default=False)
    follow_up_date = models.DateField(null=True, blank=True)
    created_at = models.DateTimeField(auto_now_add=True)
    updated_at = models.DateTimeField(auto_now=True)

    def __str__(self):
        return f"Telemedicine Session {self.id} - {self.patient.email}"

    def get_duration(self):
        if self.started_at and self.ended_at:
            return int((self.ended_at - self.started_at).total_seconds() / 60)
        return 0


class TelemedicineSessionParticipant(models.Model):
    ROLE_CHOICES = (
        ('DOCTOR', 'Doctor'),
        ('PATIENT', 'Patient'),
        ('NURSE', 'Nurse'),
        ('TECHNICIAN', 'Technician'),
        ('INTERPRETER', 'Interpreter'),
        ('OBSERVER', 'Observer'),
    )

    session = models.ForeignKey(TelemedicineSession, on_delete=models.CASCADE, related_name='participants')
    user = models.ForeignKey(settings.AUTH_USER_MODEL, on_delete=models.CASCADE)
    role = models.CharField(max_length=20, choices=ROLE_CHOICES)
    joined_at = models.DateTimeField(null=True, blank=True)
    left_at = models.DateTimeField(null=True, blank=True)
    is_present = models.BooleanField(default=False)
    connection_quality = models.CharField(max_length=50, blank=True)
    device_info = models.JSONField(default=dict, blank=True)
    created_at = models.DateTimeField(auto_now_add=True)

    class Meta:
        unique_together = ('session', 'user')

    def __str__(self):
        return f"{self.user.email} - {self.session}"


class TelemedicineSessionChat(models.Model):
    session = models.ForeignKey(TelemedicineSession, on_delete=models.CASCADE, related_name='chat_messages')
    sender = models.ForeignKey(settings.AUTH_USER_MODEL, on_delete=models.CASCADE)
    message = models.TextField()
    is_system_message = models.BooleanField(default=False)
    is_edited = models.BooleanField(default=False)
    is_deleted = models.BooleanField(default=False)
    sent_at = models.DateTimeField(auto_now_add=True)
    edited_at = models.DateTimeField(null=True, blank=True)

    def __str__(self):
        return f"Chat message from {self.sender.email}"


class TelemedicineSessionFile(models.Model):
    FILE_TYPES = (
        ('IMAGE', 'Image'),
        ('DOCUMENT', 'Document'),
        ('PRESCRIPTION', 'Prescription'),
        ('REPORT', 'Report'),
        ('OTHER', 'Other'),
    )

    session = models.ForeignKey(TelemedicineSession, on_delete=models.CASCADE, related_name='files')
    uploaded_by = models.ForeignKey(settings.AUTH_USER_MODEL, on_delete=models.CASCADE)
    file_type = models.CharField(max_length=20, choices=FILE_TYPES)
    file = models.FileField(upload_to='telemedicine/files/')
    filename = models.CharField(max_length=255)
    file_size = models.PositiveIntegerField()
    description = models.TextField(blank=True)
    uploaded_at = models.DateTimeField(auto_now_add=True)

    def __str__(self):
        return f"{self.filename} - {self.session}"


class TelemedicinePrescription(models.Model):
    session = models.ForeignKey(TelemedicineSession, on_delete=models.CASCADE, related_name='prescriptions')
    prescribed_by = models.ForeignKey(settings.AUTH_USER_MODEL, on_delete=models.CASCADE, related_name='telemedicine_prescriptions')
    prescription_number = models.CharField(max_length=50, unique=True)
    medications = models.JSONField(default=list)
    instructions = models.TextField(blank=True)
    notes = models.TextField(blank=True)
    is_emailed = models.BooleanField(default=False)
    is_printed = models.BooleanField(default=False)
    created_at = models.DateTimeField(auto_now_add=True)

    def __str__(self):
        return f"Prescription {self.prescription_number} - {self.session}"


class TelemedicineDevice(models.Model):
    DEVICE_TYPES = (
        ('CAMERA', 'Camera'),
        ('MICROPHONE', 'Microphone'),
        ('SPEAKER', 'Speaker'),
        ('MONITOR', 'Monitor'),
        ('THERMOMETER', 'Thermometer'),
        ('BP_MONITOR', 'Blood Pressure Monitor'),
        ('PULSE_OXIMETER', 'Pulse Oximeter'),
        ('ECG', 'ECG Device'),
        ('OTHER', 'Other'),
    )

    name = models.CharField(max_length=200)
    device_type = models.CharField(max_length=20, choices=DEVICE_TYPES)
    manufacturer = models.CharField(max_length=200, blank=True)
    model_number = models.CharField(max_length=100, blank=True)
    serial_number = models.CharField(max_length=100, unique=True)
    is_active = models.BooleanField(default=True)
    last_calibration = models.DateTimeField(null=True, blank=True)
    next_calibration = models.DateTimeField(null=True, blank=True)
    location = models.CharField(max_length=200, blank=True)
    notes = models.TextField(blank=True)
    created_at = models.DateTimeField(auto_now_add=True)
    updated_at = models.DateTimeField(auto_now=True)

    def __str__(self):
        return f"{self.name} ({self.device_type})"