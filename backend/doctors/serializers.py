from rest_framework import serializers
from doctors.models import DoctorProfile, DoctorAvailability, Specialization


class SpecializationSerializer(serializers.ModelSerializer):
    class Meta:
        model = Specialization
        fields = ('id', 'name', 'description', 'created_at')
        read_only_fields = ('id', 'created_at')


class DoctorListSerializer(serializers.ModelSerializer):
    user = serializers.StringRelatedField(read_only=True)
    specialization_name = serializers.CharField(source='specialization.name', read_only=True)

    class Meta:
        model = DoctorProfile
        fields = (
            'id', 'user', 'specialization', 'specialization_name',
            'qualification', 'experience_years', 'consultation_fee', 'is_available'
        )


class DoctorDetailSerializer(serializers.ModelSerializer):
    user = serializers.StringRelatedField(read_only=True)
    availabilities = serializers.SerializerMethodField()
    specialization_name = serializers.CharField(source='specialization.name', read_only=True)

    class Meta:
        model = DoctorProfile
        fields = (
            'id', 'user', 'specialization', 'specialization_name',
            'qualification', 'experience_years', 'consultation_fee',
            'about', 'available_days', 'available_hours',
            'appointment_duration', 'is_available', 'availabilities',
            'created_at', 'updated_at'
        )

    def get_availabilities(self, obj):
        availabilities = obj.availabilities.filter(is_available=True)
        return AvailabilitySerializer(availabilities, many=True).data


class AvailabilitySerializer(serializers.ModelSerializer):
    class Meta:
        model = DoctorAvailability
        fields = ('id', 'date', 'start_time', 'end_time', 'is_available')


class DoctorSerializer(serializers.ModelSerializer):
    user = serializers.StringRelatedField(read_only=True)

    class Meta:
        model = DoctorProfile
        fields = (
            'id', 'user', 'specialization', 'qualification',
            'experience_years', 'consultation_fee', 'about',
            'available_days', 'available_hours', 'appointment_duration',
            'is_available', 'created_at', 'updated_at'
        )
        read_only_fields = ('id', 'user', 'created_at', 'updated_at')
