
from rest_framework import serializers
from .models import *

class DocumentsSerializer(serializers.ModelSerializer):
    class Meta:
        model = DocumentsModel
        fields = '__all__'

class DocumentsDetailSerializer(serializers.ModelSerializer):
    class Meta:
        model = DocumentsModel
        fields = '__all__'
        depth = 1

class DocumentsCreateSerializer(serializers.ModelSerializer):
    class Meta:
        model = DocumentsModel
        fields = ('id', 'name', 'description')

    def create(self, validated_data):
        return DocumentsModel.objects.create(**validated_data)

class DocumentsUpdateSerializer(serializers.ModelSerializer):
    class Meta:
        model = DocumentsModel
        fields = ('id', 'name', 'description')

    def update(self, instance, validated_data):
        instance.name = validated_data.get('name', instance.name)
        instance.description = validated_data.get('description', instance.description)
        instance.save()
        return instance
