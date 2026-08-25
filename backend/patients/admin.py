from django.contrib import admin

from .models import PatientProfile


@admin.register(PatientProfile)
class PatientProfileAdmin(admin.ModelAdmin):
    list_display = ('user', 'gender', 'blood_group', 'city', 'state', 'created_at')
    list_filter = ('gender', 'blood_group', 'city', 'state')
    search_fields = ('user__email', 'user__first_name', 'user__last_name', 'city')
    raw_id_fields = ('user',)
    readonly_fields = ('created_at', 'updated_at')
