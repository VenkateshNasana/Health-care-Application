from followups.models import Followup
from appointments.models import Appointment


def create_followup(patient, doctor, appointment=None, scheduled_date=None, notes='', status='pending'):
    return Followup.objects.create(
        patient=patient,
        doctor=doctor,
        appointment=appointment,
        scheduled_date=scheduled_date,
        notes=notes,
        status=status
    )
