from rest_framework import permissions

class IsBillingStaff(permissions.BasePermission):
    def has_permission(self, request, view):
        return request.user.is_authenticated and request.user.role in ['ADMIN', 'FINANCE']

class IsPatientOrBillingStaff(permissions.BasePermission):
    def has_permission(self, request, view):
        if not request.user.is_authenticated:
            return False
        return request.user.role in ['ADMIN', 'FINANCE'] or request.user.role == 'PATIENT'