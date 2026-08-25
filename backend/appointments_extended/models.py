from django.db import models
from django.conf import settings
from datetime import datetime, timedelta

class AppointmentReminder(models.Model):
    REMINDER_TYPES = (
        ('EMAIL', 'Email'),
        ('SMS', 'SMS'),
        ('PUSH', 'Push Notification'),
        ('PHONE', 'Phone Call'),
    )

    STATUS_CHOICES = (
        ('PENDING', 'Pending'),
        ('SENT', 'Sent'),
        ('DELIVERED', 'Delivered'),
        ('FAILED', 'Failed'),
        ('READ', 'Read'),
    )

    appointment = models.ForeignKey('appointments.Appointment', on_delete=models.CASCADE, related_name='reminders')
    reminder_type = models.CharField(max_length=10, choices=REMINDER_TYPES)
    status = models.CharField(max_length=20, choices=STATUS_CHOICES, default='PENDING')
    scheduled_at = models.DateTimeField()
    sent_at = models.DateTimeField(null=True, blank=True)
    message = models.TextField()
    error_message = models.TextField(blank=True)
    retry_count = models.PositiveIntegerField(default=0)
    created_at = models.DateTimeField(auto_now_add=True)
    updated_at = models.DateTimeField(auto_now=True)

    def __str__(self):
        return f"{self.reminder_type} reminder for {self.appointment}"


class AppointmentFeedback(models.Model):
    RATING_CHOICES = (
        (1, '1 - Poor'),
        (2, '2 - Fair'),
        (3, '3 - Good'),
        (4, '4 - Very Good'),
        (5, '5 - Excellent'),
    )

    appointment = models.OneToOneField('appointments.Appointment', on_delete=models.CASCADE, related_name='feedback')
    patient = models.ForeignKey(settings.AUTH_USER_MODEL, on_delete=models.CASCADE, related_name='appointment_feedbacks')
    doctor = models.ForeignKey(settings.AUTH_USER_MODEL, on_delete=models.CASCADE, related_name='received_feedbacks')
    rating = models.PositiveIntegerField(choices=RATING_CHOICES)
    comments = models.TextField(blank=True)
    would_recommend = models.BooleanField(default=True)
    wait_time_rating = models.PositiveIntegerField(choices=RATING_CHOICES, null=True, blank=True)
    staff_friendliness = models.PositiveIntegerField(choices=RATING_CHOICES, null=True, blank=True)
    facility_cleanliness = models.PositiveIntegerField(choices=RATING_CHOICES, null=True, blank=True)
    is_anonymous = models.BooleanField(default=False)
    is_verified = models.BooleanField(default=False)
    created_at = models.DateTimeField(auto_now_add=True)
    updated_at = models.DateTimeField(auto_now=True)

    def __str__(self):
        return f"Feedback for {self.appointment} - Rating: {self.rating}"


class AppointmentDocument(models.Model):
    DOCUMENT_TYPES = (
        ('REFERRAL', 'Referral Letter'),
        ('REPORT', 'Medical Report'),
        ('IMAGING', 'Imaging'),
        ('LAB_RESULT', 'Lab Result'),
        ('PRESCRIPTION', 'Prescription'),
        ('CONSENT_FORM', 'Consent Form'),
        ('OTHER', 'Other'),
    )

    appointment = models.ForeignKey('appointments.Appointment', on_delete=models.CASCADE, related_name='documents')
    document_type = models.CharField(max_length=20, choices=DOCUMENT_TYPES)
    title = models.CharField(max_length=200)
    description = models.TextField(blank=True)
    file = models.FileField(upload_to='appointment_documents/')
    file_size = models.PositiveIntegerField()
    file_type = models.CharField(max_length=100)
    uploaded_by = models.ForeignKey(settings.AUTH_USER_MODEL, on_delete=models.CASCADE, related_name='uploaded_appointment_documents')
    uploaded_at = models.DateTimeField(auto_now_add=True)
    is_verified = models.BooleanField(default=False)
    verified_by = models.ForeignKey(settings.AUTH_USER_MODEL, on_delete=models.SET_NULL, null=True, related_name='verified_appointment_documents')
    verified_at = models.DateTimeField(null=True, blank=True)

    def __str__(self):
        return f"{self.title} - {self.appointment}"


class AppointmentCheckIn(models.Model):
    CHECK_IN_STATUS = (
        ('PENDING', 'Pending'),
        ('CHECKED_IN', 'Checked In'),
        ('IN_PROGRESS', 'In Progress'),
        ('COMPLETED', 'Completed'),
        ('CANCELLED', 'Cancelled'),
        ('NO_SHOW', 'No Show'),
    )

    appointment = models.OneToOneField('appointments.Appointment', on_delete=models.CASCADE, related_name='check_in')
    status = models.CharField(max_length=20, choices=CHECK_IN_STATUS, default='PENDING')
    checked_in_at = models.DateTimeField(null=True, blank=True)
    checked_in_by = models.ForeignKey(settings.AUTH_USER_MODEL, on_delete=models.SET_NULL, null=True, related_name='check_ins')
    notes = models.TextField(blank=True)
    vitals = models.JSONField(default=dict, blank=True)
    created_at = models.DateTimeField(auto_now_add=True)
    updated_at = models.DateTimeField(auto_now=True)

    def __str__(self):
        return f"Check-in for {self.appointment}"