from django.contrib import admin

from .models import Feedback


@admin.register(Feedback)
class FeedbackAdmin(admin.ModelAdmin):
    list_display = ('patient', 'appointment', 'rating', 'created_at')
    list_filter = ('rating', 'created_at')
    search_fields = ('patient__user__email', 'message')
    raw_id_fields = ('patient', 'appointment')
    readonly_fields = ('created_at',)
