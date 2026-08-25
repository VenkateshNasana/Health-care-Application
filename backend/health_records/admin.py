from django.contrib import admin
from .models import *

class Health_recordsAdmin(admin.ModelAdmin):
    list_display = ("id",)
    list_filter = ()
    search_fields = ()
