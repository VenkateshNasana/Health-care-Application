from notifications.models import Notification


def create_notification(user, title, message):
    return Notification.objects.create(user=user, title=title, message=message)


def mark_notification_read(notification_id, user):
    notification = Notification.objects.get(id=notification_id, user=user)
    notification.is_read = True
    notification.save()
    return notification


def mark_all_notifications_read(user):
    Notification.objects.filter(user=user, is_read=False).update(is_read=True)
