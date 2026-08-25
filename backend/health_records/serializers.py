from rest_framework import serializers
from .models import *

class Health_recordsSerializer(serializers.ModelSerializer):
    class Meta:
        model = Health_recordsModel
        fields = "__all__"
