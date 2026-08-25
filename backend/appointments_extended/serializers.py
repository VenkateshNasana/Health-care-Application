from rest_framework import serializers
from .models import *

class Appointments_extendedSerializer(serializers.ModelSerializer):
    class Meta:
        model = Appointments_extendedModel
        fields = "__all__"
