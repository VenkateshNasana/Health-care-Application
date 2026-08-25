from rest_framework import generics, permissions
from rest_framework.viewsets import ModelViewSet
from feedback.models import Feedback
from feedback.serializers import FeedbackSerializer
from accounts.permissions import IsAdmin, IsDoctor, IsPatient
from patients.models import PatientProfile


class FeedbackViewSet(ModelViewSet):
    serializer_class = FeedbackSerializer
    permission_classes = [permissions.IsAuthenticated]

    def get_queryset(self):
        user = self.request.user
        if user.role in ['ADMIN', 'DOCTOR']:
            return Feedback.objects.all()
        else:
            return Feedback.objects.filter(patient__user=user)

    def perform_create(self, serializer):
        patient_profile = PatientProfile.objects.get(user=self.request.user)
        serializer.save(patient=patient_profile)
