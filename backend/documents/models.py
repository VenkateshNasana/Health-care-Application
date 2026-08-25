from django.db import models
from django.conf import settings

class DocumentCategory(models.Model):
    name = models.CharField(max_length=200)
    description = models.TextField(blank=True)
    is_active = models.BooleanField(default=True)
    created_at = models.DateTimeField(auto_now_add=True)

    def __str__(self):
        return self.name


class MedicalDocument(models.Model):
    DOCUMENT_TYPES = (
        ('CONSENT_FORM', 'Consent Form'),
        ('MEDICAL_HISTORY', 'Medical History'),
        ('LAB_REPORT', 'Lab Report'),
        ('IMAGING_REPORT', 'Imaging Report'),
        ('DISCHARGE_SUMMARY', 'Discharge Summary'),
        ('PRESCRIPTION', 'Prescription'),
        ('INSURANCE_CARD', 'Insurance Card'),
        ('ID_PROOF', 'ID Proof'),
        ('OTHER', 'Other'),
    )

    patient = models.ForeignKey(settings.AUTH_USER_MODEL, on_delete=models.CASCADE, related_name='documents')
    category = models.ForeignKey(DocumentCategory, on_delete=models.CASCADE, related_name='documents')
    document_type = models.CharField(max_length=30, choices=DOCUMENT_TYPES)
    title = models.CharField(max_length=200)
    description = models.TextField(blank=True)
    file = models.FileField(upload_to='medical_documents/')
    file_size = models.PositiveIntegerField()
    file_type = models.CharField(max_length=100)
    is_verified = models.BooleanField(default=False)
    verified_by = models.ForeignKey(settings.AUTH_USER_MODEL, on_delete=models.SET_NULL, null=True, related_name='verified_documents')
    verified_at = models.DateTimeField(null=True, blank=True)
    uploaded_by = models.ForeignKey(settings.AUTH_USER_MODEL, on_delete=models.CASCADE, related_name='uploaded_documents')
    uploaded_at = models.DateTimeField(auto_now_add=True)
    expiry_date = models.DateField(null=True, blank=True)
    is_expired = models.BooleanField(default=False)

    def __str__(self):
        return f"{self.title} - {self.patient.email}"


class DocumentShare(models.Model):
    document = models.ForeignKey(MedicalDocument, on_delete=models.CASCADE, related_name='shares')
    shared_with = models.ForeignKey(settings.AUTH_USER_MODEL, on_delete=models.CASCADE, related_name='shared_documents')
    shared_by = models.ForeignKey(settings.AUTH_USER_MODEL, on_delete=models.CASCADE, related_name='shared_by_user')
    can_edit = models.BooleanField(default=False)
    can_download = models.BooleanField(default=True)
    shared_at = models.DateTimeField(auto_now_add=True)
    expires_at = models.DateTimeField(null=True, blank=True)
    message = models.TextField(blank=True)

    def __str__(self):
        return f"{self.document.title} shared with {self.shared_with.email}"


class DocumentTemplate(models.Model):
    name = models.CharField(max_length=200)
    document_type = models.CharField(max_length=30, choices=MedicalDocument.DOCUMENT_TYPES)
    template_file = models.FileField(upload_to='document_templates/')
    is_active = models.BooleanField(default=True)
    created_by = models.ForeignKey(settings.AUTH_USER_MODEL, on_delete=models.CASCADE, related_name='created_templates')
    created_at = models.DateTimeField(auto_now_add=True)

    def __str__(self):
        return self.name