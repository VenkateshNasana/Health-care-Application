
from django.db import transaction
from django.core.cache import cache
from .models import *
from django.utils import timezone

class MessagingService:
    CACHE_TIMEOUT = 300

    @staticmethod
    @transaction.atomic
    def create_item(data):
        item = MessagingModel.objects.create(**data)
        cache.delete(f'messaging_list')
        return item

    @staticmethod
    def get_all():
        cache_key = f'messaging_list'
        items = cache.get(cache_key)
        if items is None:
            items = list(MessagingModel.objects.all())
            cache.set(cache_key, items, MessagingService.CACHE_TIMEOUT)
        return items

    @staticmethod
    def get_by_id(item_id):
        return MessagingModel.objects.filter(id=item_id).first()

    @staticmethod
    @transaction.atomic
    def update_item(item_id, data):
        item = MessagingModel.objects.filter(id=item_id).first()
        if item:
            for key, value in data.items():
                setattr(item, key, value)
            item.save()
            cache.delete(f'messaging_list')
        return item

    @staticmethod
    @transaction.atomic
    def delete_item(item_id):
        item = MessagingModel.objects.filter(id=item_id).first()
        if item:
            item.delete()
            cache.delete(f'messaging_list')
            return True
        return False

    @staticmethod
    def search(query):
        return MessagingModel.objects.filter(name__icontains=query)

    @staticmethod
    def get_recent(limit=10):
        return MessagingModel.objects.order_by('-created_at')[:limit]

    @staticmethod
    def get_statistics():
        total = MessagingModel.objects.count()
        recent = MessagingModel.objects.filter(
            created_at__gte=timezone.now() - timezone.timedelta(days=30)
        ).count()
        return {'total': total, 'recent': recent}
