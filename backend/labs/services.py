
from django.db import transaction
from django.core.cache import cache
from .models import *
from django.utils import timezone

class LabsService:
    CACHE_TIMEOUT = 300

    @staticmethod
    @transaction.atomic
    def create_item(data):
        item = LabsModel.objects.create(**data)
        cache.delete(f'labs_list')
        return item

    @staticmethod
    def get_all():
        cache_key = f'labs_list'
        items = cache.get(cache_key)
        if items is None:
            items = list(LabsModel.objects.all())
            cache.set(cache_key, items, LabsService.CACHE_TIMEOUT)
        return items

    @staticmethod
    def get_by_id(item_id):
        return LabsModel.objects.filter(id=item_id).first()

    @staticmethod
    @transaction.atomic
    def update_item(item_id, data):
        item = LabsModel.objects.filter(id=item_id).first()
        if item:
            for key, value in data.items():
                setattr(item, key, value)
            item.save()
            cache.delete(f'labs_list')
        return item

    @staticmethod
    @transaction.atomic
    def delete_item(item_id):
        item = LabsModel.objects.filter(id=item_id).first()
        if item:
            item.delete()
            cache.delete(f'labs_list')
            return True
        return False

    @staticmethod
    def search(query):
        return LabsModel.objects.filter(name__icontains=query)

    @staticmethod
    def get_recent(limit=10):
        return LabsModel.objects.order_by('-created_at')[:limit]

    @staticmethod
    def get_statistics():
        total = LabsModel.objects.count()
        recent = LabsModel.objects.filter(
            created_at__gte=timezone.now() - timezone.timedelta(days=30)
        ).count()
        return {'total': total, 'recent': recent}
