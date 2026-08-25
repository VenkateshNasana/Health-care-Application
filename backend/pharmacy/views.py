from rest_framework import viewsets
from .models import *
from .serializers import *

class PharmacyViewSet(viewsets.ModelViewSet):
    queryset = PharmacyModel.objects.all()
    serializer_class = PharmacySerializer
