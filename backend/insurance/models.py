from django.db import models
from django.conf import settings

class InsuranceProvider(models.Model):
    name = models.CharField(max_length=200)
    provider_id = models.CharField(max_length=100, unique=True)
    contact_email = models.EmailField()
    contact_phone = models.CharField(max_length=20)
    address = models.TextField()
    website = models.URLField(blank=True)
    is_active = models.BooleanField(default=True)
    created_at = models.DateTimeField(auto_now_add=True)

    def __str__(self):
        return self.name


class InsurancePolicy(models.Model):
    POLICY_TYPES = (
        ('INDIVIDUAL', 'Individual'),
        ('FAMILY', 'Family'),
        ('GROUP', 'Group'),
        ('CORPORATE', 'Corporate'),
    )

    patient = models.ForeignKey(settings.AUTH_USER_MODEL, on_delete=models.CASCADE, related_name='insurance_policies')
    provider = models.ForeignKey(InsuranceProvider, on_delete=models.CASCADE, related_name='policies')
    policy_number = models.CharField(max_length=100)
    policy_type = models.CharField(max_length=20, choices=POLICY_TYPES)
    group_number = models.CharField(max_length=100, blank=True)
    subscriber_name = models.CharField(max_length=200)
    subscriber_relationship = models.CharField(max_length=50, default='Self')
    coverage_start = models.DateField()
    coverage_end = models.DateField(null=True, blank=True)
    deductible = models.DecimalField(max_digits=10, decimal_places=2, default=0)
    coinsurance = models.DecimalField(max_digits=5, decimal_places=2, default=80)
    out_of_pocket_max = models.DecimalField(max_digits=10, decimal_places=2, default=0)
    is_active = models.BooleanField(default=True)
    created_at = models.DateTimeField(auto_now_add=True)

    def __str__(self):
        return f"{self.policy_number} - {self.patient.email}"


class InsuranceClaim(models.Model):
    STATUS_CHOICES = (
        ('SUBMITTED', 'Submitted'),
        ('UNDER_REVIEW', 'Under Review'),
        ('APPROVED', 'Approved'),
        ('DENIED', 'Denied'),
        ('PARTIAL', 'Partially Approved'),
        ('PAID', 'Paid'),
        ('APPEALED', 'Appealed'),
    )

    patient = models.ForeignKey(settings.AUTH_USER_MODEL, on_delete=models.CASCADE, related_name='insurance_claims')
    policy = models.ForeignKey(InsurancePolicy, on_delete=models.CASCADE, related_name='claims')
    claim_number = models.CharField(max_length=100, unique=True)
    invoice = models.ForeignKey('billing.Invoice', on_delete=models.CASCADE, related_name='insurance_claims')
    status = models.CharField(max_length=20, choices=STATUS_CHOICES, default='SUBMITTED')
    billed_amount = models.DecimalField(max_digits=12, decimal_places=2)
    approved_amount = models.DecimalField(max_digits=12, decimal_places=2, default=0)
    patient_responsibility = models.DecimalField(max_digits=12, decimal_places=2, default=0)
    submitted_date = models.DateField()
    processed_date = models.DateField(null=True, blank=True)
    notes = models.TextField(blank=True)
    created_at = models.DateTimeField(auto_now_add=True)
    updated_at = models.DateTimeField(auto_now=True)

    def __str__(self):
        return f"Claim {self.claim_number} - {self.patient.email}"