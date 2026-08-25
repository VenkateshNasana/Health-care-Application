from rest_framework import viewsets
from .models import *
from .serializers import *

class Appointments_extendedViewSet(viewsets.ModelViewSet):
    queryset = Appointments_extendedModel.objects.all()
    serializer_class = Appointments_extendedSerializer
