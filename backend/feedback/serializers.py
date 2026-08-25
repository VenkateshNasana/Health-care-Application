from rest_framework import serializers
from feedback.models import Feedback


class FeedbackSerializer(serializers.ModelSerializer):
    patient_name = serializers.CharField(source='patient.__str__', read_only=True)

    class Meta:
        model = Feedback
        fields = (
            'id', 'patient', 'patient_name', 'appointment',
            'rating', 'message', 'created_at'
        )
        read_only_fields = ('id', 'patient', 'created_at')
