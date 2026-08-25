from rest_framework import serializers
from notifications.models import Notification


class NotificationSerializer(serializers.ModelSerializer):
    class Meta:
        model = Notification
        fields = (
            'id', 'user', 'title', 'message', 'notification_type',
            'is_read', 'related_appointment', 'created_at'
        )
        read_only_fields = ('id', 'user', 'created_at')
