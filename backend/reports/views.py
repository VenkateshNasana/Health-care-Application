from rest_framework import generics, permissions
from rest_framework.viewsets import ModelViewSet
from reports.models import MedicalReport
from reports.serializers import ReportSerializer
from accounts.permissions import IsAdmin, IsDoctor, IsPatient, IsOwnerOrAdmin


class ReportViewSet(ModelViewSet):
    serializer_class = ReportSerializer
    permission_classes = [permissions.IsAuthenticated, IsOwnerOrAdmin]

    def get_queryset(self):
        user = self.request.user
        if user.role == 'ADMIN':
            return MedicalReport.objects.all()
        elif user.role == 'DOCTOR':
            return MedicalReport.objects.filter(uploaded_by=user)
        else:
            return MedicalReport.objects.filter(patient__user=user)

    def perform_create(self, serializer):
        serializer.save(uploaded_by=self.request.user)
