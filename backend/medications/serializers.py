
from rest_framework import serializers
from .models import *

class MedicationsSerializer(serializers.ModelSerializer):
    class Meta:
        model = MedicationsModel
        fields = '__all__'

class MedicationsDetailSerializer(serializers.ModelSerializer):
    class Meta:
        model = MedicationsModel
        fields = '__all__'
        depth = 1

class MedicationsCreateSerializer(serializers.ModelSerializer):
    class Meta:
        model = MedicationsModel
        fields = ('id', 'name', 'description')

    def create(self, validated_data):
        return MedicationsModel.objects.create(**validated_data)

class MedicationsUpdateSerializer(serializers.ModelSerializer):
    class Meta:
        model = MedicationsModel
        fields = ('id', 'name', 'description')

    def update(self, instance, validated_data):
        instance.name = validated_data.get('name', instance.name)
        instance.description = validated_data.get('description', instance.description)
        instance.save()
        return instance
