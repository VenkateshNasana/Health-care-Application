import json
from datetime import date, timedelta

from django.test import TestCase
from django.urls import reverse
from rest_framework import status
from rest_framework.test import APIClient

from accounts.models import User
from patients.models import PatientProfile
from doctors.models import DoctorProfile, Specialization, DoctorAvailability
from appointments.models import Appointment


class AuthenticationTests(TestCase):
    def setUp(self):
        self.client = APIClient()

    def test_register(self):
        response = self.client.post(reverse('register'), {
            'email': 'new@example.test',
            'username': 'newuser',
            'password': 'NewPass123!',
            'password2': 'NewPass123!',
            'first_name': 'New',
            'last_name': 'User',
            'role': User.Role.PATIENT
        })
        self.assertEqual(response.status_code, status.HTTP_201_CREATED)

    def test_login(self):
        user = User.objects.create_user(
            email='testpatient@example.test',
            username='testpatient',
            password='TestPass123!',
            role=User.Role.PATIENT,
            first_name='Test',
            last_name='Patient'
        )
        response = self.client.post(reverse('login'), {
            'email': 'testpatient@example.test',
            'password': 'TestPass123!'
        })
        self.assertEqual(response.status_code, status.HTTP_200_OK)
        self.assertIn('access', response.data)


class PatientAPITests(TestCase):
    def setUp(self):
        self.client = APIClient()
        self.patient_user = User.objects.create_user(
            email='patient@example.test',
            username='patient',
            password='Pass123!',
            role=User.Role.PATIENT
        )
        self.patient_profile = PatientProfile.objects.create(
            user=self.patient_user,
            date_of_birth='1990-01-01',
            gender='M',
            blood_group='O+'
        )
        self.client.force_authenticate(user=self.patient_user)

    def test_get_profile(self):
        response = self.client.get(reverse('patient-me'))
        self.assertEqual(response.status_code, status.HTTP_200_OK)

    def test_update_profile(self):
        response = self.client.patch(reverse('patient-me'), {
            'first_name': 'Updated'
        })
        self.assertEqual(response.status_code, status.HTTP_200_OK)


class DoctorAPITests(TestCase):
    def setUp(self):
        self.client = APIClient()
        self.specialization = Specialization.objects.create(
            name='Cardiology',
            description='Heart care'
        )
        self.doctor_user = User.objects.create_user(
            email='doctor@example.test',
            username='doctor',
            password='Pass123!',
            role=User.Role.DOCTOR
        )
        self.doctor_profile = DoctorProfile.objects.create(
            user=self.doctor_user,
            specialization=self.specialization,
            qualification='MBBS',
            experience_years=5
        )
        self.client.force_authenticate(user=self.doctor_user)

    def test_get_doctors(self):
        self.client.force_authenticate(user=self.doctor_user)
        response = self.client.get(reverse('doctor-me'))
        self.assertEqual(response.status_code, status.HTTP_200_OK)


class AppointmentAPITests(TestCase):
    def setUp(self):
        self.client = APIClient()
        self.specialization = Specialization.objects.create(name='Cardiology')
        self.patient_user = User.objects.create_user(
            email='patient2@example.test',
            username='patient2',
            password='Pass123!',
            role=User.Role.PATIENT
        )
        self.patient_profile = PatientProfile.objects.create(
            user=self.patient_user,
            date_of_birth='1990-01-01',
            gender='M',
            blood_group='O+'
        )
        self.doctor_user = User.objects.create_user(
            email='doctor2@example.test',
            username='doctor2',
            password='Pass123!',
            role=User.Role.DOCTOR
        )
        self.doctor_profile = DoctorProfile.objects.create(
            user=self.doctor_user,
            specialization=self.specialization
        )
        DoctorAvailability.objects.create(
            doctor=self.doctor_profile,
            date=date.today() + timedelta(days=2),
            start_time='09:00:00',
            end_time='17:00:00',
            is_available=True
        )
        self.appointment = Appointment.objects.create(
            patient=self.patient_profile,
            doctor=self.doctor_profile,
            appointment_date=date.today() + timedelta(days=1),
            appointment_time='10:00:00',
            reason='Checkup'
        )

    def test_list_appointments(self):
        self.client.force_authenticate(user=self.patient_user)
        response = self.client.get(reverse('appointment-list'))
        self.assertEqual(response.status_code, status.HTTP_200_OK)

    def test_book_appointment(self):
        self.client.force_authenticate(user=self.patient_user)
        response = self.client.post(reverse('appointment-list'), {
            'doctor': self.doctor_profile.id,
            'appointment_date': str(date.today() + timedelta(days=2)),
            'appointment_time': '14:00:00',
            'reason': 'Follow-up'
        })
        self.assertEqual(response.status_code, status.HTTP_201_CREATED)
