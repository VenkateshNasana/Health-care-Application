from rest_framework import serializers
from reports.models import MedicalReport


class ReportSerializer(serializers.ModelSerializer):
    uploaded_by_name = serializers.CharField(source='uploaded_by.__str__', read_only=True)

    class Meta:
        model = MedicalReport
        fields = (
            'id', 'patient', 'uploaded_by', 'uploaded_by_name', 'title',
            'report_type', 'file', 'file_size', 'file_type', 'description',
            'created_at', 'updated_at'
        )
        read_only_fields = ('id', 'uploaded_by', 'file_size', 'file_type', 'created_at', 'updated_at')

    def create(self, validated_data):
        validated_data['uploaded_by'] = self.context['request'].user
        return super().create(validated_data)
