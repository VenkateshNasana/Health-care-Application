from rest_framework import serializers
from prescriptions.models import Prescription, PrescriptionItem


class PrescriptionItemSerializer(serializers.ModelSerializer):
    class Meta:
        model = PrescriptionItem
        fields = ('id', 'medicine_name', 'dosage', 'frequency', 'duration', 'instructions', 'created_at')
        read_only_fields = ('id', 'created_at')


class PrescriptionSerializer(serializers.ModelSerializer):
    patient_name = serializers.CharField(source='patient.__str__', read_only=True)
    doctor_name = serializers.CharField(source='doctor.__str__', read_only=True)
    items = PrescriptionItemSerializer(many=True, read_only=True)

    class Meta:
        model = Prescription
        fields = (
            'id', 'patient', 'patient_name', 'doctor', 'doctor_name',
            'appointment', 'notes', 'items', 'created_at', 'updated_at'
        )
        read_only_fields = ('id', 'created_at', 'updated_at')
