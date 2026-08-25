from rest_framework import serializers
from .models import *

class TelemedicineSerializer(serializers.ModelSerializer):
    class Meta:
        model = TelemedicineModel
        fields = "__all__"
