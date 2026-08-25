from rest_framework import generics, permissions
from rest_framework.viewsets import ModelViewSet
from consultations.models import Consultation
from consultations.serializers import ConsultationSerializer
from accounts.permissions import IsAdmin, IsDoctor
from rest_framework.decorators import action
from rest_framework.response import Response
from django.shortcuts import get_object_or_404
from appointments.models import Appointment


class ConsultationViewSet(ModelViewSet):
    serializer_class = ConsultationSerializer
    permission_classes = [permissions.IsAuthenticated]

    def get_queryset(self):
        user = self.request.user
        if user.role == 'ADMIN':
            return Consultation.objects.all()
        elif user.role == 'DOCTOR':
            return Consultation.objects.filter(appointment__doctor__user=user)
        else:
            return Consultation.objects.filter(appointment__patient__user=user)

    def perform_create(self, serializer):
        appointment = serializer.validated_data.get('appointment')
        serializer.save()
