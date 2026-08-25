
from rest_framework import serializers
from .models import *

class LabsSerializer(serializers.ModelSerializer):
    class Meta:
        model = LabsModel
        fields = '__all__'

class LabsDetailSerializer(serializers.ModelSerializer):
    class Meta:
        model = LabsModel
        fields = '__all__'
        depth = 1

class LabsCreateSerializer(serializers.ModelSerializer):
    class Meta:
        model = LabsModel
        fields = ('id', 'name', 'description')

    def create(self, validated_data):
        return LabsModel.objects.create(**validated_data)

class LabsUpdateSerializer(serializers.ModelSerializer):
    class Meta:
        model = LabsModel
        fields = ('id', 'name', 'description')

    def update(self, instance, validated_data):
        instance.name = validated_data.get('name', instance.name)
        instance.description = validated_data.get('description', instance.description)
        instance.save()
        return instance
