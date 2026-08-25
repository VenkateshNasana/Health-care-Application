from rest_framework import generics, permissions
from patients.models import PatientProfile
from patients.serializers import PatientSerializer
from accounts.permissions import IsOwnerOrAdmin, IsPatient


class PatientProfileView(generics.RetrieveUpdateAPIView):
    serializer_class = PatientSerializer
    permission_classes = [permissions.IsAuthenticated, IsOwnerOrAdmin]

    def get_object(self):
        return self.request.user.patient_profile


class DoctorListView(generics.ListAPIView):
    permission_classes = [permissions.IsAuthenticated, IsPatient]

    def get_serializer_class(self):
        from doctors.serializers import DoctorListSerializer
        return DoctorListSerializer

    def get_queryset(self):
        from doctors.models import DoctorProfile
        queryset = DoctorProfile.objects.filter(is_available=True)
        specialization = self.request.query_params.get('specialization')
        search = self.request.query_params.get('search')
        if specialization:
            queryset = queryset.filter(specialization__name__icontains=specialization)
        if search:
            queryset = queryset.filter(user__first_name__icontains=search) | queryset.filter(user__last_name__icontains=search)
        return queryset


class DoctorDetailView(generics.RetrieveAPIView):
    permission_classes = [permissions.IsAuthenticated, IsPatient]

    def get_serializer_class(self):
        from doctors.serializers import DoctorDetailSerializer
        return DoctorDetailSerializer

    def get_queryset(self):
        from doctors.models import DoctorProfile
        return DoctorProfile.objects.filter(is_available=True)
