
from rest_framework import serializers
from .models import *

class InsuranceSerializer(serializers.ModelSerializer):
    class Meta:
        model = InsuranceModel
        fields = '__all__'

class InsuranceDetailSerializer(serializers.ModelSerializer):
    class Meta:
        model = InsuranceModel
        fields = '__all__'
        depth = 1

class InsuranceCreateSerializer(serializers.ModelSerializer):
    class Meta:
        model = InsuranceModel
        fields = ('id', 'name', 'description')

    def create(self, validated_data):
        return InsuranceModel.objects.create(**validated_data)

class InsuranceUpdateSerializer(serializers.ModelSerializer):
    class Meta:
        model = InsuranceModel
        fields = ('id', 'name', 'description')

    def update(self, instance, validated_data):
        instance.name = validated_data.get('name', instance.name)
        instance.description = validated_data.get('description', instance.description)
        instance.save()
        return instance
