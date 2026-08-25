from reports.models import Report


def upload_report(patient, doctor, report_type, file, description=''):
    return Report.objects.create(
        patient=patient,
        doctor=doctor,
        report_type=report_type,
        file=file,
        description=description
    )


def delete_report(report_id, user):
    report = Report.objects.get(id=report_id)
    if report.patient != user and (not hasattr(user, 'doctor_profile') or report.doctor != user.doctor_profile):
        raise PermissionError("You do not have permission to delete this report.")
    report.file.delete()
    report.delete()
