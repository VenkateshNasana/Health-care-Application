
from django.db import transaction
from django.core.cache import cache
from .models import *
from django.utils import timezone

class MedicationsService:
    CACHE_TIMEOUT = 300

    @staticmethod
    @transaction.atomic
    def create_item(data):
        item = MedicationsModel.objects.create(**data)
        cache.delete(f'medications_list')
        return item

    @staticmethod
    def get_all():
        cache_key = f'medications_list'
        items = cache.get(cache_key)
        if items is None:
            items = list(MedicationsModel.objects.all())
            cache.set(cache_key, items, MedicationsService.CACHE_TIMEOUT)
        return items

    @staticmethod
    def get_by_id(item_id):
        return MedicationsModel.objects.filter(id=item_id).first()

    @staticmethod
    @transaction.atomic
    def update_item(item_id, data):
        item = MedicationsModel.objects.filter(id=item_id).first()
        if item:
            for key, value in data.items():
                setattr(item, key, value)
            item.save()
            cache.delete(f'medications_list')
        return item

    @staticmethod
    @transaction.atomic
    def delete_item(item_id):
        item = MedicationsModel.objects.filter(id=item_id).first()
        if item:
            item.delete()
            cache.delete(f'medications_list')
            return True
        return False

    @staticmethod
    def search(query):
        return MedicationsModel.objects.filter(name__icontains=query)

    @staticmethod
    def get_recent(limit=10):
        return MedicationsModel.objects.order_by('-created_at')[:limit]

    @staticmethod
    def get_statistics():
        total = MedicationsModel.objects.count()
        recent = MedicationsModel.objects.filter(
            created_at__gte=timezone.now() - timezone.timedelta(days=30)
        ).count()
        return {'total': total, 'recent': recent}
