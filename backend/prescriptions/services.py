from prescriptions.models import Prescription
from consultations.models import Consultation


def create_prescription(consultation, doctor, patient, medications=None, instructions=''):
    if medications is None:
        medications = []
    return Prescription.objects.create(
        consultation=consultation,
        doctor=doctor,
        patient=patient,
        medications=medications,
        instructions=instructions
    )
