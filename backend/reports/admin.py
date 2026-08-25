from django.contrib import admin

from .models import MedicalReport


@admin.register(MedicalReport)
class MedicalReportAdmin(admin.ModelAdmin):
    list_display = ('title', 'patient', 'report_type', 'file_size', 'created_at')
    list_filter = ('report_type', 'created_at')
    search_fields = ('title', 'patient__user__email')
    raw_id_fields = ('patient', 'uploaded_by')
    readonly_fields = ('created_at', 'updated_at', 'file_size', 'file_type')
