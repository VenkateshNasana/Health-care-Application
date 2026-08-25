from django.db import models
from django.conf import settings

class MedicationCategory(models.Model):
    name = models.CharField(max_length=200)
    description = models.TextField(blank=True)
    is_active = models.BooleanField(default=True)
    created_at = models.DateTimeField(auto_now_add=True)

    def __str__(self):
        return self.name


class Medication(models.Model):
    name = models.CharField(max_length=200)
    generic_name = models.CharField(max_length=200, blank=True)
    brand_name = models.CharField(max_length=200, blank=True)
    category = models.ForeignKey(MedicationCategory, on_delete=models.CASCADE, related_name='medications')
    dosage_form = models.CharField(max_length=100)
    strength = models.CharField(max_length=100)
    manufacturer = models.CharField(max_length=200, blank=True)
    description = models.TextField(blank=True)
    side_effects = models.TextField(blank=True)
    contraindications = models.TextField(blank=True)
    is_prescription_required = models.BooleanField(default=True)
    is_controlled = models.BooleanField(default=False)
    is_active = models.BooleanField(default=True)
    created_at = models.DateTimeField(auto_now_add=True)

    def __str__(self):
        return f"{self.name} ({self.strength})"


class Prescription(models.Model):
    STATUS_CHOICES = (
        ('ACTIVE', 'Active'),
        ('COMPLETED', 'Completed'),
        ('CANCELLED', 'Cancelled'),
        ('EXPIRED', 'Expired'),
    )

    patient = models.ForeignKey(settings.AUTH_USER_MODEL, on_delete=models.CASCADE, related_name='prescriptions')
    doctor = models.ForeignKey(settings.AUTH_USER_MODEL, on_delete=models.CASCADE, related_name='prescribed_medications')
    prescription_number = models.CharField(max_length=50, unique=True)
    status = models.CharField(max_length=20, choices=STATUS_CHOICES, default='ACTIVE')
    issue_date = models.DateField()
    start_date = models.DateField()
    end_date = models.DateField(null=True, blank=True)
    refills_remaining = models.PositiveIntegerField(default=0)
    notes = models.TextField(blank=True)
    created_at = models.DateTimeField(auto_now_add=True)
    updated_at = models.DateTimeField(auto_now=True)

    def __str__(self):
        return f"Rx {self.prescription_number} - {self.patient.email}"


class PrescriptionItem(models.Model):
    FREQUENCY_CHOICES = (
        ('ONCE', 'Once'),
        ('DAILY', 'Daily'),
        ('TWICE_DAILY', 'Twice Daily'),
        ('THREE_TIMES_DAILY', 'Three Times Daily'),
        ('AS_NEEDED', 'As Needed'),
        ('WEEKLY', 'Weekly'),
        ('OTHER', 'Other'),
    )

    prescription = models.ForeignKey(Prescription, on_delete=models.CASCADE, related_name='items')
    medication = models.ForeignKey(Medication, on_delete=models.CASCADE)
    dosage = models.CharField(max_length=100)
    frequency = models.CharField(max_length=20, choices=FREQUENCY_CHOICES)
    route = models.CharField(max_length=50, blank=True)
    duration_days = models.PositiveIntegerField(null=True, blank=True)
    quantity = models.PositiveIntegerField()
    refills = models.PositiveIntegerField(default=0)
    instructions = models.TextField(blank=True)
    created_at = models.DateTimeField(auto_now_add=True)

    def __str__(self):
        return f"{self.medication.name} - {self.prescription.prescription_number}"


class MedicationRefill(models.Model):
    STATUS_CHOICES = (
        ('REQUESTED', 'Requested'),
        ('APPROVED', 'Approved'),
        ('DENIED', 'Denied'),
        ('PROCESSED', 'Processed'),
        ('PICKED_UP', 'Picked Up'),
    )

    prescription_item = models.ForeignKey(PrescriptionItem, on_delete=models.CASCADE, related_name='refills')
    status = models.CharField(max_length=20, choices=STATUS_CHOICES, default='REQUESTED')
    requested_date = models.DateField()
    processed_date = models.DateField(null=True, blank=True)
    processed_by = models.ForeignKey(settings.AUTH_USER_MODEL, on_delete=models.SET_NULL, null=True, related_name='processed_refills')
    notes = models.TextField(blank=True)
    created_at = models.DateTimeField(auto_now_add=True)

    def __str__(self):
        return f"Refill for {self.prescription_item.medication.name}"


class MedicationInteraction(models.Model):
    SEVERITY_CHOICES = (
        ('MINOR', 'Minor'),
        ('MODERATE', 'Moderate'),
        ('MAJOR', 'Major'),
        ('CONTRAINDICATED', 'Contraindicated'),
    )

    medication1 = models.ForeignKey(Medication, on_delete=models.CASCADE, related_name='interactions_as_first')
    medication2 = models.ForeignKey(Medication, on_delete=models.CASCADE, related_name='interactions_as_second')
    severity = models.CharField(max_length=20, choices=SEVERITY_CHOICES)
    description = models.TextField()
    management = models.TextField(blank=True)
    is_active = models.BooleanField(default=True)
    created_at = models.DateTimeField(auto_now_add=True)

    def __str__(self):
        return f"{self.medication1.name} + {self.medication2.name}"