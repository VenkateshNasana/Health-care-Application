from rest_framework import generics, permissions
from doctors.models import DoctorProfile, DoctorAvailability
from doctors.serializers import DoctorSerializer, AvailabilitySerializer
from accounts.permissions import IsAdmin, IsDoctor, IsOwnerOrAdmin


class DoctorListView(generics.ListAPIView):
    serializer_class = DoctorSerializer
    permission_classes = [permissions.IsAuthenticated, IsAdmin]
    queryset = DoctorProfile.objects.all()


class DoctorDetailView(generics.RetrieveUpdateAPIView):
    serializer_class = DoctorSerializer
    permission_classes = [permissions.IsAuthenticated, IsAdmin, IsOwnerOrAdmin]
    queryset = DoctorProfile.objects.all()


class DoctorMeView(generics.RetrieveUpdateAPIView):
    serializer_class = DoctorSerializer
    permission_classes = [permissions.IsAuthenticated, IsDoctor]

    def get_object(self):
        return self.request.user.doctor_profile


class DoctorAvailabilityView(generics.ListCreateAPIView):
    serializer_class = AvailabilitySerializer

    def get_permissions(self):
        if self.request.method == 'POST':
            return [permissions.IsAuthenticated(), IsDoctor()]
        return [permissions.IsAuthenticated()]

    def get_queryset(self):
        doctor_id = self.kwargs.get('pk')
        return DoctorAvailability.objects.filter(doctor_id=doctor_id)

    def perform_create(self, serializer):
        doctor_id = self.kwargs.get('pk')
        if self.request.user.doctor_profile.id != int(doctor_id):
            raise permissions.PermissionDenied("You can only add availability to your own profile.")
        serializer.save(doctor_id=doctor_id)
