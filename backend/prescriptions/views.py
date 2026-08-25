from rest_framework import generics, permissions
from rest_framework.viewsets import ModelViewSet
from prescriptions.models import Prescription
from prescriptions.serializers import PrescriptionSerializer
from accounts.permissions import IsAdmin, IsDoctor


class PrescriptionViewSet(ModelViewSet):
    serializer_class = PrescriptionSerializer
    permission_classes = [permissions.IsAuthenticated]

    def get_queryset(self):
        user = self.request.user
        if user.role == 'ADMIN':
            return Prescription.objects.all()
        elif user.role == 'DOCTOR':
            return Prescription.objects.filter(doctor__user=user)
        else:
            return Prescription.objects.filter(patient__user=user)

    def perform_create(self, serializer):
        serializer.save()
