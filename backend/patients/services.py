from doctors.models import Doctor


def search_doctors(specialization=None, search=None):
    queryset = Doctor.objects.filter(is_available=True)
    if specialization:
        queryset = queryset.filter(specialization__icontains=specialization)
    if search:
        queryset = queryset.filter(user__first_name__icontains=search) | queryset.filter(user__last_name__icontains=search)
    return queryset
