from django.contrib import admin

from .models import Prescription, PrescriptionItem


class PrescriptionItemInline(admin.TabularInline):
    model = PrescriptionItem
    extra = 0


@admin.register(Prescription)
class PrescriptionAdmin(admin.ModelAdmin):
    list_display = ('patient', 'doctor', 'appointment', 'created_at')
    list_filter = ('created_at',)
    search_fields = ('patient__user__email', 'doctor__user__email')
    raw_id_fields = ('patient', 'doctor', 'appointment')
    readonly_fields = ('created_at', 'updated_at')
    inlines = [PrescriptionItemInline]


@admin.register(PrescriptionItem)
class PrescriptionItemAdmin(admin.ModelAdmin):
    list_display = ('prescription', 'medicine_name', 'dosage', 'frequency', 'duration')
    list_filter = ('frequency',)
    search_fields = ('medicine_name',)
    raw_id_fields = ('prescription',)
