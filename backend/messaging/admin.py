
from django.contrib import admin
from .models import *

@admin.register(MessagingModel)
class MessagingAdmin(admin.ModelAdmin):
    list_display = ('id', 'created_at')
    list_filter = ('created_at',)
    search_fields = ('id',)
