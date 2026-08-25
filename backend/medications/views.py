
from rest_framework import viewsets, status
from rest_framework.decorators import action
from rest_framework.response import Response
from django_filters.rest_framework import DjangoFilterBackend
from rest_framework.filters import SearchFilter, OrderingFilter
from .models import *
from .serializers import *
from .permissions import *

class MedicationsViewSet(viewsets.ModelViewSet):
    queryset = MedicationsModel.objects.all()
    serializer_class = MedicationsSerializer
    permission_classes = [IsmedicationsStaff]
    filter_backends = [DjangoFilterBackend, SearchFilter, OrderingFilter]
    filterset_fields = ['id', 'created_at']
    search_fields = ['id']
    ordering_fields = ['id', 'created_at']
    ordering = ['-created_at']

    def get_serializer_class(self):
        if self.action == 'retrieve':
            return MedicationsDetailSerializer
        elif self.action == 'create':
            return MedicationsCreateSerializer
        elif self.action in ['update', 'partial_update']:
            return MedicationsUpdateSerializer
        return MedicationsSerializer

    @action(detail=False, methods=['get'])
    def stats(self, request):
        total = self.get_queryset().count()
        return Response({'total': total})

    @action(detail=True, methods=['post'])
    def activate(self, request, pk=None):
        instance = self.get_object()
        instance.is_active = True
        instance.save()
        return Response({'status': 'activated'})

    @action(detail=True, methods=['post'])
    def deactivate(self, request, pk=None):
        instance = self.get_object()
        instance.is_active = False
        instance.save()
        return Response({'status': 'deactivated'})
