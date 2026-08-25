from django.contrib import admin

from .models import FollowUp


@admin.register(FollowUp)
class FollowUpAdmin(admin.ModelAdmin):
    list_display = ('patient', 'doctor', 'follow_up_date', 'priority', 'status')
    list_filter = ('priority', 'status', 'follow_up_date')
    search_fields = ('patient__user__email', 'doctor__user__email')
    raw_id_fields = ('patient', 'doctor', 'appointment')
    readonly_fields = ('created_at', 'updated_at')
    date_hierarchy = 'follow_up_date'
