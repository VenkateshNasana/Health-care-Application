from rest_framework import serializers
from appointments.models import Appointment


class AppointmentSerializer(serializers.ModelSerializer):
    patient_name = serializers.CharField(source='patient.__str__', read_only=True)
    doctor_name = serializers.CharField(source='doctor.__str__', read_only=True)

    class Meta:
        model = Appointment
        fields = (
            'id', 'patient', 'patient_name', 'doctor', 'doctor_name',
            'appointment_date', 'appointment_time', 'status', 'reason',
            'notes', 'created_at', 'updated_at', 'cancelled_at', 'rescheduled_at'
        )
        read_only_fields = ('id', 'patient', 'created_at', 'updated_at', 'cancelled_at', 'rescheduled_at')
