from consultations.models import Consultation
from appointments.models import Appointment


def create_consultation(appointment, doctor, patient, diagnosis='', symptoms='', notes=''):
    return Consultation.objects.create(
        appointment=appointment,
        doctor=doctor,
        patient=patient,
        diagnosis=diagnosis,
        symptoms=symptoms,
        notes=notes
    )
