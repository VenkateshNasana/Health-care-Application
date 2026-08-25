from rest_framework import serializers
from followups.models import FollowUp


class FollowupSerializer(serializers.ModelSerializer):
    patient_name = serializers.CharField(source='patient.__str__', read_only=True)
    doctor_name = serializers.CharField(source='doctor.__str__', read_only=True)

    class Meta:
        model = FollowUp
        fields = (
            'id', 'patient', 'patient_name', 'doctor', 'doctor_name',
            'appointment', 'follow_up_date', 'instructions', 'priority',
            'status', 'notes', 'created_at', 'updated_at'
        )
        read_only_fields = ('id', 'created_at', 'updated_at')
