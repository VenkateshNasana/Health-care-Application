from django.contrib import admin

from .models import Appointment


@admin.register(Appointment)
class AppointmentAdmin(admin.ModelAdmin):
    list_display = ('patient', 'doctor', 'appointment_date', 'appointment_time', 'status', 'created_at')
    list_filter = ('status', 'appointment_date')
    search_fields = ('patient__user__email', 'doctor__user__email', 'reason')
    raw_id_fields = ('patient', 'doctor')
    readonly_fields = ('created_at', 'updated_at', 'cancelled_at', 'rescheduled_at')
    date_hierarchy = 'appointment_date'
