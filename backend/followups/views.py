from rest_framework import generics, permissions
from rest_framework.viewsets import ModelViewSet
from followups.models import FollowUp
from followups.serializers import FollowupSerializer
from accounts.permissions import IsAdmin, IsDoctor, IsPatient, IsOwnerOrAdmin


class FollowupViewSet(ModelViewSet):
    serializer_class = FollowupSerializer
    permission_classes = [permissions.IsAuthenticated, IsOwnerOrAdmin]

    def get_queryset(self):
        user = self.request.user
        if user.role == 'ADMIN':
            return FollowUp.objects.all()
        elif user.role == 'DOCTOR':
            return FollowUp.objects.filter(doctor__user=user)
        else:
            return FollowUp.objects.filter(patient__user=user)

    def perform_create(self, serializer):
        serializer.save(doctor=self.request.user.doctor_profile if self.request.user.role == 'DOCTOR' else None)
