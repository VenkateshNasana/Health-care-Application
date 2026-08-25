
from rest_framework import serializers
from .models import *

class MessagingSerializer(serializers.ModelSerializer):
    class Meta:
        model = MessagingModel
        fields = '__all__'

class MessagingDetailSerializer(serializers.ModelSerializer):
    class Meta:
        model = MessagingModel
        fields = '__all__'
        depth = 1

class MessagingCreateSerializer(serializers.ModelSerializer):
    class Meta:
        model = MessagingModel
        fields = ('id', 'name', 'description')

    def create(self, validated_data):
        return MessagingModel.objects.create(**validated_data)

class MessagingUpdateSerializer(serializers.ModelSerializer):
    class Meta:
        model = MessagingModel
        fields = ('id', 'name', 'description')

    def update(self, instance, validated_data):
        instance.name = validated_data.get('name', instance.name)
        instance.description = validated_data.get('description', instance.description)
        instance.save()
        return instance
