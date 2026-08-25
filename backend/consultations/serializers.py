from rest_framework import serializers
from consultations.models import Consultation


class ConsultationSerializer(serializers.ModelSerializer):
    appointment_details = serializers.CharField(source='appointment.__str__', read_only=True)

    class Meta:
        model = Consultation
        fields = (
            'id', 'appointment', 'appointment_details', 'summary',
            'doctor_notes', 'prescription', 'follow_up_date',
            'follow_up_instructions', 'created_at', 'updated_at'
        )
        read_only_fields = ('id', 'created_at', 'updated_at')
