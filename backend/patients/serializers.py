from rest_framework import serializers
from patients.models import PatientProfile


class PatientSerializer(serializers.ModelSerializer):
    user = serializers.StringRelatedField(read_only=True)
    first_name = serializers.CharField(source='user.first_name', required=False)
    last_name = serializers.CharField(source='user.last_name', required=False)
    email = serializers.EmailField(source='user.email', read_only=True)

    class Meta:
        model = PatientProfile
        fields = (
            'id', 'user', 'first_name', 'last_name', 'email',
            'date_of_birth', 'gender', 'blood_group', 'address',
            'city', 'state', 'pincode', 'emergency_contact_name',
            'emergency_contact_phone', 'allergies', 'medical_history',
            'created_at', 'updated_at'
        )
        read_only_fields = ('id', 'user', 'created_at', 'updated_at')

    def update(self, instance, validated_data):
        user_data = validated_data.pop('user', {})
        for attr, value in user_data.items():
            setattr(instance.user, attr, value)
        instance.user.save()
        return super().update(instance, validated_data)
