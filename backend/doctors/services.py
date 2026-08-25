from doctors.models import Doctor, Availability


def get_doctor_detail(doctor_id):
    return Doctor.objects.get(id=doctor_id, is_available=True)


def add_availability(doctor, day, start_time, end_time):
    return Availability.objects.create(doctor=doctor, day=day, start_time=start_time, end_time=end_time)
