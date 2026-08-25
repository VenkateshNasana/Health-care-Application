
from django.db import transaction
from django.core.cache import cache
from .models import *
from django.utils import timezone

class DocumentsService:
    CACHE_TIMEOUT = 300

    @staticmethod
    @transaction.atomic
    def create_item(data):
        item = DocumentsModel.objects.create(**data)
        cache.delete(f'documents_list')
        return item

    @staticmethod
    def get_all():
        cache_key = f'documents_list'
        items = cache.get(cache_key)
        if items is None:
            items = list(DocumentsModel.objects.all())
            cache.set(cache_key, items, DocumentsService.CACHE_TIMEOUT)
        return items

    @staticmethod
    def get_by_id(item_id):
        return DocumentsModel.objects.filter(id=item_id).first()

    @staticmethod
    @transaction.atomic
    def update_item(item_id, data):
        item = DocumentsModel.objects.filter(id=item_id).first()
        if item:
            for key, value in data.items():
                setattr(item, key, value)
            item.save()
            cache.delete(f'documents_list')
        return item

    @staticmethod
    @transaction.atomic
    def delete_item(item_id):
        item = DocumentsModel.objects.filter(id=item_id).first()
        if item:
            item.delete()
            cache.delete(f'documents_list')
            return True
        return False

    @staticmethod
    def search(query):
        return DocumentsModel.objects.filter(name__icontains=query)

    @staticmethod
    def get_recent(limit=10):
        return DocumentsModel.objects.order_by('-created_at')[:limit]

    @staticmethod
    def get_statistics():
        total = DocumentsModel.objects.count()
        recent = DocumentsModel.objects.filter(
            created_at__gte=timezone.now() - timezone.timedelta(days=30)
        ).count()
        return {'total': total, 'recent': recent}
