
from django.contrib import admin
from .models import *

@admin.register(DocumentsModel)
class DocumentsAdmin(admin.ModelAdmin):
    list_display = ('id', 'created_at')
    list_filter = ('created_at',)
    search_fields = ('id',)
