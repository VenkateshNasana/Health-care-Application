from audit.models import AuditLog


def create_audit_log(user, action, model_name, object_id, changes=None, ip_address=None):
    if changes is None:
        changes = {}
    return AuditLog.objects.create(
        user=user,
        action=action,
        model_name=model_name,
        object_id=object_id,
        changes=changes,
        ip_address=ip_address
    )
