from rest_framework import serializers
from .models import *

class PharmacySerializer(serializers.ModelSerializer):
    class Meta:
        model = PharmacyModel
        fields = "__all__"
