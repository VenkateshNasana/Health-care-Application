
from rest_framework import serializers
from .models import *

class BillingSerializer(serializers.ModelSerializer):
    class Meta:
        model = BillingModel
        fields = '__all__'

class BillingDetailSerializer(serializers.ModelSerializer):
    class Meta:
        model = BillingModel
        fields = '__all__'
        depth = 1

class BillingCreateSerializer(serializers.ModelSerializer):
    class Meta:
        model = BillingModel
        fields = ('id', 'name', 'description')

    def create(self, validated_data):
        return BillingModel.objects.create(**validated_data)

class BillingUpdateSerializer(serializers.ModelSerializer):
    class Meta:
        model = BillingModel
        fields = ('id', 'name', 'description')

    def update(self, instance, validated_data):
        instance.name = validated_data.get('name', instance.name)
        instance.description = validated_data.get('description', instance.description)
        instance.save()
        return instance
