from rest_framework import viewsets
from .models import *
from .serializers import *

class Health_recordsViewSet(viewsets.ModelViewSet):
    queryset = Health_recordsModel.objects.all()
    serializer_class = Health_recordsSerializer
