from feedback.models import Feedback
from doctors.models import Doctor


def create_feedback(patient, doctor, rating, comment=''):
    return Feedback.objects.create(
        patient=patient,
        doctor=doctor,
        rating=rating,
        comment=comment
    )


def get_doctor_feedback(doctor):
    return Feedback.objects.filter(doctor=doctor)
