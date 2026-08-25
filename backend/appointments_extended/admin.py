from django.contrib import admin
from .models import *

class Appointments_extendedAdmin(admin.ModelAdmin):
    list_display = ("id",)
    list_filter = ()
    search_fields = ()
