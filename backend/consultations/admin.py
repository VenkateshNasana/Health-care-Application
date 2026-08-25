from django.contrib import admin

from .models import Consultation


@admin.register(Consultation)
class ConsultationAdmin(admin.ModelAdmin):
    list_display = ('appointment', 'follow_up_date', 'created_at')
    list_filter = ('follow_up_date',)
    raw_id_fields = ('appointment', 'prescription')
    readonly_fields = ('created_at', 'updated_at')
