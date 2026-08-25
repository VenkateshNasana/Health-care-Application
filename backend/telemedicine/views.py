from rest_framework import viewsets
from .models import *
from .serializers import *

class TelemedicineViewSet(viewsets.ModelViewSet):
    queryset = TelemedicineModel.objects.all()
    serializer_class = TelemedicineSerializer
