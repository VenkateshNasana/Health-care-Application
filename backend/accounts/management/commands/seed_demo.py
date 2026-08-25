import random
from datetime import date, datetime, time, timedelta

from django.core.files.base import ContentFile
from django.core.management.base import BaseCommand
from django.utils import timezone

from accounts.models import User
from appointments.models import Appointment
from audit.models import AuditLog
from consultations.models import Consultation
from doctors.models import DoctorAvailability, DoctorProfile, Specialization
from feedback.models import Feedback
from followups.models import FollowUp
from notifications.models import Notification
from patients.models import PatientProfile
from prescriptions.models import Prescription, PrescriptionItem
from reports.models import MedicalReport


class Command(BaseCommand):
    help = 'Seed demo data for CareBridge application'

    def handle(self, *args, **options):
        self.stdout.write(self.style.NOTICE('Starting demo data seeding...'))

        self.create_specializations()
        self.create_demo_users()
        self.create_patient_profiles()
        self.create_doctor_profiles()
        self.create_doctor_availabilities()
        self.create_appointments()
        self.create_prescriptions()
        self.create_consultations()
        self.create_reports()
        self.create_followups()
        self.create_notifications()
        self.create_feedbacks()
        self.create_audit_logs()

        self.stdout.write(self.style.SUCCESS('Demo data seeding completed successfully!'))

    def create_specializations(self):
        self.stdout.write('Creating specializations...')
        specializations = [
            ('Cardiology', 'Diagnosis and treatment of heart and blood vessel disorders'),
            ('Dermatology', 'Treatment of skin, hair, and nail conditions'),
            ('Endocrinology', 'Treatment of hormonal and metabolic disorders'),
            ('Gastroenterology', 'Treatment of digestive system disorders'),
            ('General Medicine', 'Primary care and general health management'),
            ('Neurology', 'Treatment of nervous system disorders'),
            ('Orthopedics', 'Treatment of musculoskeletal system disorders'),
            ('Pediatrics', 'Medical care for infants, children, and adolescents'),
            ('Psychiatry', 'Mental health and behavioral disorder treatment'),
            ('Pulmonology', 'Treatment of respiratory system disorders'),
        ]
        for name, description in specializations:
            Specialization.objects.get_or_create(name=name, defaults={'description': description})
        self.stdout.write(self.style.SUCCESS(f'Created {len(specializations)} specializations'))

    def create_demo_users(self):
        self.stdout.write('Creating demo users...')

        demo_users = [
            {
                'email': 'demo.patient@example.test',
                'password': 'DemoPatient123!',
                'first_name': 'Rahul',
                'last_name': 'Sharma',
                'role': User.Role.PATIENT,
                'phone': '+919876543210',
            },
            {
                'email': 'demo.doctor@example.test',
                'password': 'DemoDoctor123!',
                'first_name': 'Priya',
                'last_name': 'Patel',
                'role': User.Role.DOCTOR,
                'phone': '+919876543211',
            },
            {
                'email': 'demo.admin@example.test',
                'password': 'DemoAdmin123!',
                'first_name': 'Admin',
                'last_name': 'User',
                'role': User.Role.ADMIN,
                'phone': '+919876543212',
                'is_staff': True,
                'is_superuser': True,
            },
        ]

        additional_patients = [
            {'email': 'amit.kumar@example.test', 'first_name': 'Amit', 'last_name': 'Kumar', 'phone': '+919876543213'},
            {'email': 'sneha.reddy@example.test', 'first_name': 'Sneha', 'last_name': 'Reddy', 'phone': '+919876543214'},
            {'email': 'vikram.singh@example.test', 'first_name': 'Vikram', 'last_name': 'Singh', 'phone': '+919876543215'},
        ]

        additional_doctors = [
            {'email': 'dr.gupta@example.test', 'first_name': 'Rajesh', 'last_name': 'Gupta', 'phone': '+919876543216'},
            {'email': 'dr.mehta@example.test', 'first_name': 'Anjali', 'last_name': 'Mehta', 'phone': '+919876543217'},
            {'email': 'dr.joshi@example.test', 'first_name': 'Suresh', 'last_name': 'Joshi', 'phone': '+919876543218'},
        ]

        for user_data in demo_users:
            password = user_data.pop('password')
            is_staff = user_data.pop('is_staff', False)
            is_superuser = user_data.pop('is_superuser', False)
            user, created = User.objects.get_or_create(
                email=user_data['email'],
                defaults={
                    'username': user_data['email'],
                    'first_name': user_data['first_name'],
                    'last_name': user_data['last_name'],
                    'role': user_data['role'],
                    'phone': user_data['phone'],
                    'is_staff': is_staff,
                    'is_superuser': is_superuser,
                }
            )
            if created:
                user.set_password(password)
                user.save()

        for patient_data in additional_patients:
            user, created = User.objects.get_or_create(
                email=patient_data['email'],
                defaults={
                    'username': patient_data['email'],
                    'first_name': patient_data['first_name'],
                    'last_name': patient_data['last_name'],
                    'role': User.Role.PATIENT,
                    'phone': patient_data['phone'],
                }
            )
            if created:
                user.set_password('DemoPatient123!')
                user.save()

        for doctor_data in additional_doctors:
            user, created = User.objects.get_or_create(
                email=doctor_data['email'],
                defaults={
                    'username': doctor_data['email'],
                    'first_name': doctor_data['first_name'],
                    'last_name': doctor_data['last_name'],
                    'role': User.Role.DOCTOR,
                    'phone': doctor_data['phone'],
                }
            )
            if created:
                user.set_password('DemoDoctor123!')
                user.save()

        self.stdout.write(self.style.SUCCESS('Created demo users'))

    def create_patient_profiles(self):
        self.stdout.write('Creating patient profiles...')
        patients = User.objects.filter(role=User.Role.PATIENT)

        cities = ['Mumbai', 'Delhi', 'Bangalore', 'Chennai', 'Hyderabad', 'Pune', 'Kolkata']
        states = ['Maharashtra', 'Delhi', 'Karnataka', 'Tamil Nadu', 'Telangana', 'West Bengal']
        blood_groups = ['A+', 'A-', 'B+', 'B-', 'AB+', 'AB-', 'O+', 'O-']
        genders = ['M', 'F', 'O']

        allergies_list = [
            'Penicillin',
            'Peanuts',
            'Dust mites',
            'Shellfish',
            'Latex',
            'None',
        ]

        medical_histories = [
            'No significant medical history',
            'Mild asthma diagnosed in childhood',
            'Type 2 diabetes, managed with medication',
            'Hypertension, controlled with lifestyle changes',
            'Previous knee surgery in 2020',
        ]

        for i, user in enumerate(patients):
            PatientProfile.objects.get_or_create(
                user=user,
                defaults={
                    'date_of_birth': date(1980 + i * 5, 1 + i, 15),
                    'gender': genders[i % len(genders)],
                    'blood_group': random.choice(blood_groups),
                    'address': f'{100 + i} Demo Street, Area {i + 1}',
                    'city': cities[i % len(cities)],
                    'state': states[i % len(states)],
                    'pincode': f'{400001 + i:06d}',
                    'emergency_contact_name': f'Emergency Contact {i + 1}',
                    'emergency_contact_phone': f'+9198765432{20 + i:02d}',
                    'allergies': random.choice(allergies_list),
                    'medical_history': random.choice(medical_histories),
                }
            )
        self.stdout.write(self.style.SUCCESS('Created patient profiles'))

    def create_doctor_profiles(self):
        self.stdout.write('Creating doctor profiles...')
        doctors = User.objects.filter(role=User.Role.DOCTOR)
        specializations = list(Specialization.objects.all())

        qualifications = [
            'MBBS, MD (Internal Medicine)',
            'MBBS, MS (Orthopedics)',
            'MBBS, DM (Cardiology)',
            'MBBS, MD (Pediatrics)',
            'MBBS, DNB (Dermatology)',
            'MBBS, MD (Psychiatry)',
        ]

        about_texts = [
            'Experienced physician with a passion for patient care and evidence-based medicine.',
            'Dedicated healthcare professional committed to providing comprehensive medical care.',
            'Specialist with extensive experience in treating complex medical conditions.',
            'Compassionate doctor focused on preventive care and patient education.',
        ]

        available_days_options = [
            ['Monday', 'Tuesday', 'Wednesday', 'Thursday', 'Friday'],
            ['Monday', 'Wednesday', 'Friday', 'Saturday'],
            ['Tuesday', 'Thursday', 'Saturday'],
            ['Monday', 'Tuesday', 'Wednesday', 'Thursday', 'Friday', 'Saturday'],
        ]

        available_hours_options = [
            {'start': '09:00', 'end': '17:00'},
            {'start': '10:00', 'end': '16:00'},
            {'start': '08:00', 'end': '14:00'},
            {'start': '14:00', 'end': '20:00'},
        ]

        for i, user in enumerate(doctors):
            DoctorProfile.objects.get_or_create(
                user=user,
                defaults={
                    'specialization': specializations[i % len(specializations)],
                    'qualification': qualifications[i % len(qualifications)],
                    'experience_years': 5 + i * 3,
                    'about': about_texts[i % len(about_texts)],
                    'consultation_fee': 500 + (i * 200),
                    'available_days': available_days_options[i % len(available_days_options)],
                    'available_hours': available_hours_options[i % len(available_hours_options)],
                    'appointment_duration': 30,
                    'is_available': True,
                }
            )
        self.stdout.write(self.style.SUCCESS('Created doctor profiles'))

    def create_doctor_availabilities(self):
        self.stdout.write('Creating doctor availabilities...')
        doctors = DoctorProfile.objects.all()
        today = date.today()

        for doctor in doctors:
            for day_offset in range(1, 15):
                avail_date = today + timedelta(days=day_offset)
                DoctorAvailability.objects.get_or_create(
                    doctor=doctor,
                    date=avail_date,
                    start_time=time(9, 0),
                    end_time=time(13, 0),
                    defaults={'is_available': True}
                )
                DoctorAvailability.objects.get_or_create(
                    doctor=doctor,
                    date=avail_date,
                    start_time=time(14, 0),
                    end_time=time(18, 0),
                    defaults={'is_available': True}
                )
        self.stdout.write(self.style.SUCCESS('Created doctor availabilities'))

    def create_appointments(self):
        self.stdout.write('Creating appointments...')
        patients = list(PatientProfile.objects.all())
        doctors = list(DoctorProfile.objects.all())
        today = date.today()

        reasons = [
            'Regular health checkup',
            'Fever and cold symptoms',
            'Back pain consultation',
            'Skin rash examination',
            'Diabetes follow-up',
            'Blood pressure monitoring',
            'Anxiety and stress management',
            'Digestive issues',
        ]

        statuses = [
            Appointment.Status.UPCOMING,
            Appointment.Status.CONFIRMED,
            Appointment.Status.COMPLETED,
            Appointment.Status.UPCOMING,
            Appointment.Status.CONFIRMED,
        ]

        for i in range(10):
            appointment_date = today + timedelta(days=i - 3)
            appointment_time = time(9 + (i % 8), 0)
            patient = patients[i % len(patients)]
            doctor = doctors[i % len(doctors)]

            appointment, created = Appointment.objects.get_or_create(
                patient=patient,
                doctor=doctor,
                appointment_date=appointment_date,
                appointment_time=appointment_time,
                defaults={
                    'status': statuses[i % len(statuses)],
                    'reason': reasons[i % len(reasons)],
                    'notes': f'Demo appointment notes for appointment {i + 1}',
                }
            )
        self.stdout.write(self.style.SUCCESS('Created appointments'))

    def create_prescriptions(self):
        self.stdout.write('Creating prescriptions...')
        appointments = Appointment.objects.filter(status=Appointment.Status.COMPLETED)

        medicines = [
            ('Paracetamol', '500mg', PrescriptionItem.Frequency.THRICE_DAILY, '5 days'),
            ('Amoxicillin', '250mg', PrescriptionItem.Frequency.THRICE_DAILY, '7 days'),
            ('Omeprazole', '20mg', PrescriptionItem.Frequency.ONCE_DAILY, '14 days'),
            ('Metformin', '500mg', PrescriptionItem.Frequency.TWICE_DAILY, '30 days'),
            ('Amlodipine', '5mg', PrescriptionItem.Frequency.ONCE_DAILY, '30 days'),
            ('Cetirizine', '10mg', PrescriptionItem.Frequency.ONCE_DAILY, '3 days'),
            ('Ibuprofen', '400mg', PrescriptionItem.Frequency.THRICE_DAILY, '5 days'),
            ('Vitamin D3', '60000IU', PrescriptionItem.Frequency.WEEKLY, '8 weeks'),
        ]

        instructions = [
            'Take after meals',
            'Take before meals',
            'Take with plenty of water',
            'Avoid alcohol while on this medication',
            'May cause drowsiness',
            'Complete the full course',
        ]

        for i, appointment in enumerate(appointments):
            prescription, created = Prescription.objects.get_or_create(
                patient=appointment.patient,
                doctor=appointment.doctor,
                appointment=appointment,
                defaults={
                    'notes': f'Prescription notes for appointment on {appointment.appointment_date}',
                }
            )
            if created:
                for j in range(2):
                    med_idx = (i + j) % len(medicines)
                    med_name, dosage, frequency, duration = medicines[med_idx]
                    PrescriptionItem.objects.create(
                        prescription=prescription,
                        medicine_name=med_name,
                        dosage=dosage,
                        frequency=frequency,
                        duration=duration,
                        instructions=random.choice(instructions),
                    )
        self.stdout.write(self.style.SUCCESS('Created prescriptions'))

    def create_consultations(self):
        self.stdout.write('Creating consultations...')
        completed_appointments = Appointment.objects.filter(status=Appointment.Status.COMPLETED)
        prescriptions = {p.appointment_id: p for p in Prescription.objects.all()}

        summaries = [
            'Patient presented with mild symptoms. Vitals stable. Recommended rest and medication.',
            'Follow-up consultation. Condition improving. Continue current medication.',
            'Routine checkup. All parameters within normal limits.',
            'Patient reports improvement. Advised to continue treatment and follow up in 2 weeks.',
        ]

        doctor_notes_list = [
            'Advised lifestyle modifications including diet and exercise.',
            'Monitor blood pressure regularly and maintain a log.',
            'Recommended physiotherapy sessions twice a week.',
            'Suggested stress management techniques and adequate sleep.',
        ]

        for i, appointment in enumerate(completed_appointments):
            Consultation.objects.get_or_create(
                appointment=appointment,
                defaults={
                    'summary': summaries[i % len(summaries)],
                    'doctor_notes': doctor_notes_list[i % len(doctor_notes_list)],
                    'prescription': prescriptions.get(appointment.id),
                    'follow_up_date': appointment.appointment_date + timedelta(days=14),
                    'follow_up_instructions': 'Return if symptoms worsen or new symptoms appear.',
                }
            )
        self.stdout.write(self.style.SUCCESS('Created consultations'))

    def create_reports(self):
        self.stdout.write('Creating medical reports...')
        patients = PatientProfile.objects.all()
        doctors = list(DoctorProfile.objects.all())

        report_data = [
            ('Complete Blood Count', MedicalReport.ReportType.BLOOD_TEST, 'Routine blood work report'),
            ('Chest X-Ray', MedicalReport.ReportType.X_RAY, 'Chest X-Ray for respiratory symptoms'),
            ('Lipid Profile', MedicalReport.ReportType.BLOOD_TEST, 'Cholesterol and triglyceride levels'),
            ('MRI Brain', MedicalReport.ReportType.MRI, 'MRI scan for headache evaluation'),
            ('ECG Report', MedicalReport.ReportType.ECG, 'Electrocardiogram for cardiac assessment'),
            ('Thyroid Function Test', MedicalReport.ReportType.BLOOD_TEST, 'TSH, T3, T4 levels'),
        ]

        for i, patient in enumerate(patients):
            for j, (title, report_type, description) in enumerate(report_data):
                if j % 2 == 0:
                    dummy_content = ContentFile(b'Dummy PDF content for demo purposes')
                    dummy_content.name = f'reports/demo/{report_type.lower()}_{i + 1}.pdf'
                    MedicalReport.objects.get_or_create(
                        patient=patient,
                        title=f'{title} - {i + 1}',
                        defaults={
                            'uploaded_by': doctors[i % len(doctors)].user if doctors else None,
                            'report_type': report_type,
                            'file': dummy_content,
                            'file_size': random.randint(100000, 5000000),
                            'file_type': '.pdf',
                            'description': description,
                        }
                    )
        self.stdout.write(self.style.SUCCESS('Created medical reports'))

    def create_followups(self):
        self.stdout.write('Creating follow-ups...')
        patients = list(PatientProfile.objects.all())
        doctors = list(DoctorProfile.objects.all())
        appointments = list(Appointment.objects.all())
        today = date.today()

        priorities = [FollowUp.Priority.LOW, FollowUp.Priority.MEDIUM, FollowUp.Priority.HIGH]
        statuses = [FollowUp.Status.PENDING, FollowUp.Status.COMPLETED, FollowUp.Status.OVERDUE]

        instructions_list = [
            'Continue prescribed medication and monitor symptoms.',
            'Schedule blood work before next visit.',
            'Follow up for test results discussion.',
            'Review medication effectiveness and adjust if needed.',
        ]

        for i in range(8):
            FollowUp.objects.get_or_create(
                patient=patients[i % len(patients)],
                doctor=doctors[i % len(doctors)],
                follow_up_date=today + timedelta(days=i * 3 - 5),
                defaults={
                    'appointment': appointments[i % len(appointments)] if appointments else None,
                    'instructions': instructions_list[i % len(instructions_list)],
                    'priority': priorities[i % len(priorities)],
                    'status': statuses[i % len(statuses)],
                    'notes': f'Follow-up notes for patient {i + 1}',
                }
            )
        self.stdout.write(self.style.SUCCESS('Created follow-ups'))

    def create_notifications(self):
        self.stdout.write('Creating notifications...')
        users = list(User.objects.all())
        appointments = list(Appointment.objects.all())

        notification_data = [
            ('Appointment Reminder', 'Your appointment is scheduled for tomorrow.', Notification.NotificationType.APPOINTMENT),
            ('Prescription Ready', 'Your prescription is ready for download.', Notification.NotificationType.PRESCRIPTION),
            ('Report Available', 'Your medical report has been uploaded.', Notification.NotificationType.REPORT),
            ('Follow-up Due', 'You have a follow-up appointment coming up.', Notification.NotificationType.FOLLOW_UP),
            ('System Update', 'CareBridge has been updated with new features.', Notification.NotificationType.SYSTEM),
            ('Health Reminder', 'Time for your regular health checkup.', Notification.NotificationType.REMINDER),
        ]

        for i, user in enumerate(users):
            for j, (title, message, notif_type) in enumerate(notification_data):
                if j % 2 == 0:
                    Notification.objects.get_or_create(
                        user=user,
                        title=title,
                        message=message,
                        defaults={
                            'notification_type': notif_type,
                            'is_read': random.choice([True, False]),
                            'related_appointment': appointments[i % len(appointments)] if appointments and notif_type == Notification.NotificationType.APPOINTMENT else None,
                        }
                    )
        self.stdout.write(self.style.SUCCESS('Created notifications'))

    def create_feedbacks(self):
        self.stdout.write('Creating feedbacks...')
        patients = list(PatientProfile.objects.all())
        appointments = list(Appointment.objects.filter(status=Appointment.Status.COMPLETED))

        feedback_messages = [
            'Excellent consultation. Doctor was very attentive and explained everything clearly.',
            'Good experience overall. Wait time was a bit long but consultation was thorough.',
            'Very professional and caring approach. Highly recommend.',
            'Satisfied with the treatment. Staff was helpful and courteous.',
            'Doctor listened patiently and provided clear guidance.',
        ]

        for i, appointment in enumerate(appointments[:5]):
            Feedback.objects.get_or_create(
                patient=appointment.patient,
                appointment=appointment,
                defaults={
                    'rating': random.randint(3, 5),
                    'message': feedback_messages[i % len(feedback_messages)],
                }
            )
        self.stdout.write(self.style.SUCCESS('Created feedbacks'))

    def create_audit_logs(self):
        self.stdout.write('Creating audit logs...')
        users = list(User.objects.all())

        actions = ['CREATE', 'UPDATE', 'DELETE', 'LOGIN', 'LOGOUT', 'VIEW']
        models = ['User', 'PatientProfile', 'DoctorProfile', 'Appointment', 'Prescription', 'MedicalReport']

        for i in range(20):
            user = random.choice(users)
            AuditLog.objects.create(
                user=user,
                action=random.choice(actions),
                model_name=random.choice(models),
                object_id=str(random.randint(1, 100)),
                details={
                    'action_by': user.email,
                    'timestamp': timezone.now().isoformat(),
                    'changes': {'field': 'value'},
                },
                ip_address=f'192.168.1.{random.randint(1, 255)}',
            )
        self.stdout.write(self.style.SUCCESS('Created audit logs'))
