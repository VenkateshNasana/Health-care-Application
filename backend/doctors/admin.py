from django.contrib import admin

from .models import DoctorAvailability, DoctorProfile, Specialization


@admin.register(Specialization)
class SpecializationAdmin(admin.ModelAdmin):
    list_display = ('name', 'created_at')
    search_fields = ('name',)


@admin.register(DoctorProfile)
class DoctorProfileAdmin(admin.ModelAdmin):
    list_display = ('user', 'specialization', 'qualification', 'experience_years', 'consultation_fee', 'is_available')
    list_filter = ('specialization', 'is_available', 'experience_years')
    search_fields = ('user__email', 'user__first_name', 'user__last_name', 'qualification')
    raw_id_fields = ('user', 'specialization')
    readonly_fields = ('created_at', 'updated_at')


@admin.register(DoctorAvailability)
class DoctorAvailabilityAdmin(admin.ModelAdmin):
    list_display = ('doctor', 'date', 'start_time', 'end_time', 'is_available')
    list_filter = ('is_available', 'date')
    raw_id_fields = ('doctor',)
