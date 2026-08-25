from rest_framework import generics, permissions
from audit.models import AuditLog
from audit.serializers import AuditLogSerializer
from accounts.permissions import IsAdmin


class AuditLogListView(generics.ListAPIView):
    serializer_class = AuditLogSerializer
    permission_classes = [permissions.IsAuthenticated, IsAdmin]
    queryset = AuditLog.objects.all()
    ordering = ['-created_at']
