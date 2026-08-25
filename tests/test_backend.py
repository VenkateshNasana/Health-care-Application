
import pytest
from django.test import TestCase, Client, APIClient
from django.urls import reverse
from rest_framework import status
from rest_framework_simplejwt.tokens import RefreshToken
from accounts.models import User
from patients.models import Patient
from doctors.models import Doctor
from appointments.models import Appointment
from consultations.models import Consultation
from prescriptions.models import Prescription
from reports.models import Report
from followups.models import FollowUp
from notifications.models import Notification
from feedback.models import Feedback
from billing.models import Invoice, Payment, BillingCode
from insurance.models import InsuranceProvider, InsurancePolicy, InsuranceClaim
from labs.models import LabTest, LabOrder, LabResult
from medications.models import Medication, Prescription as MedicationPrescription
from messaging.models import MessageThread, Message
from documents.models import DocumentCategory, MedicalDocument
from telemedicine.models import TelemedicineSession
from pharmacy.models import Pharmacy, PrescriptionOrder
from health_records.models import HealthRecord, VitalSigns, MedicalAllergy, Immunization, MedicalHistory


class UserAuthenticationTest(TestCase):
    def setUp(self):
        self.client = APIClient()
        self.patient_user = User.objects.create_user(
            email='patient@test.com',
            password='testpass123',
            role='PATIENT',
            first_name='Test',
            last_name='Patient'
        )
        self.doctor_user = User.objects.create_user(
            email='doctor@test.com',
            password='testpass123',
            role='DOCTOR',
            first_name='Test',
            last_name='Doctor'
        )
        self.admin_user = User.objects.create_user(
            email='admin@test.com',
            password='testpass123',
            role='ADMIN',
            first_name='Test',
            last_name='Admin'
        )

    def test_patient_registration(self):
        response = self.client.post('/api/auth/register/', {
            'email': 'newpatient@test.com',
            'password': 'newpass123',
            'first_name': 'New',
            'last_name': 'Patient',
            'role': 'PATIENT'
        })
        self.assertEqual(response.status_code, status.HTTP_201_CREATED)
        self.assertTrue(User.objects.filter(email='newpatient@test.com').exists())

    def test_doctor_registration(self):
        response = self.client.post('/api/auth/register/', {
            'email': 'newdoctor@test.com',
            'password': 'newpass123',
            'first_name': 'New',
            'last_name': 'Doctor',
            'role': 'DOCTOR'
        })
        self.assertEqual(response.status_code, status.HTTP_201_CREATED)

    def test_user_login(self):
        response = self.client.post('/api/auth/login/', {
            'email': 'patient@test.com',
            'password': 'testpass123'
        })
        self.assertEqual(response.status_code, status.HTTP_200_OK)
        self.assertIn('access', response.data)
        self.assertIn('refresh', response.data)

    def test_invalid_login(self):
        response = self.client.post('/api/auth/login/', {
            'email': 'patient@test.com',
            'password': 'wrongpassword'
        })
        self.assertEqual(response.status_code, status.HTTP_401_UNAUTHORIZED)

    def test_get_profile_authenticated(self):
        refresh = RefreshToken.for_user(self.patient_user)
        self.client.credentials(HTTP_AUTHORIZATION=f'Bearer {refresh.access_token}')
        response = self.client.get('/api/accounts/me/')
        self.assertEqual(response.status_code, status.HTTP_200_OK)
        self.assertEqual(response.data['email'], 'patient@test.com')

    def test_get_profile_unauthenticated(self):
        response = self.client.get('/api/accounts/me/')
        self.assertEqual(response.status_code, status.HTTP_401_UNAUTHORIZED)


class PatientModelTest(TestCase):
    def setUp(self):
        self.user = User.objects.create_user(
            email='patient@test.com',
            password='testpass123',
            role='PATIENT'
        )
        self.patient = Patient.objects.create(
            user=self.user,
            date_of_birth='1990-01-01',
            gender='M',
            phone='1234567890',
            address='123 Test St'
        )

    def test_patient_creation(self):
        self.assertEqual(self.patient.user.email, 'patient@test.com')
        self.assertEqual(self.patient.gender, 'M')

    def test_patient_str(self):
        self.assertEqual(str(self.patient), 'patient@test.com')


class DoctorModelTest(TestCase):
    def setUp(self):
        self.user = User.objects.create_user(
            email='doctor@test.com',
            password='testpass123',
            role='DOCTOR'
        )
        self.doctor = Doctor.objects.create(
            user=self.user,
            specialization='Cardiology',
            license_number='DOC12345',
            experience_years=10,
            consultation_fee=100.00
        )

    def test_doctor_creation(self):
        self.assertEqual(self.doctor.specialization, 'Cardiology')
        self.assertEqual(self.doctor.experience_years, 10)

    def test_doctor_str(self):
        self.assertEqual(str(self.doctor), 'doctor@test.com')


class AppointmentModelTest(TestCase):
    def setUp(self):
        self.patient_user = User.objects.create_user(
            email='patient@test.com',
            password='testpass123',
            role='PATIENT'
        )
        self.doctor_user = User.objects.create_user(
            email='doctor@test.com',
            password='testpass123',
            role='DOCTOR'
        )
        self.patient = Patient.objects.create(user=self.patient_user)
        self.doctor = Doctor.objects.create(user=self.doctor_user)
        self.appointment = Appointment.objects.create(
            patient=self.patient,
            doctor=self.doctor,
            appointment_date='2024-12-01',
            appointment_time='10:00:00',
            reason='Regular checkup',
            status='SCHEDULED'
        )

    def test_appointment_creation(self):
        self.assertEqual(self.appointment.patient.user.email, 'patient@test.com')
        self.assertEqual(self.appointment.doctor.user.email, 'doctor@test.com')
        self.assertEqual(self.appointment.status, 'SCHEDULED')

    def test_appointment_str(self):
        expected = f"Appointment {self.appointment.id} - patient@test.com with doctor@test.com"
        self.assertEqual(str(self.appointment), expected)


class APIIntegrationTest(TestCase):
    def setUp(self):
        self.client = APIClient()
        self.user = User.objects.create_user(
            email='test@test.com',
            password='testpass123',
            role='PATIENT'
        )
        refresh = RefreshToken.for_user(self.user)
        self.token = str(refresh.access_token)
        self.client.credentials(HTTP_AUTHORIZATION=f'Bearer {self.token}')

    def test_patient_dashboard(self):
        response = self.client.get('/api/patients/dashboard/')
        self.assertEqual(response.status_code, status.HTTP_200_OK)

    def test_doctor_list(self):
        response = self.client.get('/api/doctors/')
        self.assertEqual(response.status_code, status.HTTP_200_OK)

    def test_appointment_list(self):
        response = self.client.get('/api/appointments/')
        self.assertEqual(response.status_code, status.HTTP_200_OK)


class BillingModelTest(TestCase):
    def setUp(self):
        self.user = User.objects.create_user(
            email='billing@test.com',
            password='testpass123',
            role='PATIENT'
        )
        self.billing_code = BillingCode.objects.create(
            code='CONS001',
            name='General Consultation',
            code_type='CONSULTATION',
            standard_price=100.00
        )
        self.invoice = Invoice.objects.create(
            patient=self.user,
            invoice_number='INV001',
            issue_date='2024-01-01',
            due_date='2024-01-15'
        )

    def test_billing_code_creation(self):
        self.assertEqual(self.billing_code.code, 'CONS001')
        self.assertEqual(self.billing_code.standard_price, 100.00)

    def test_invoice_creation(self):
        self.assertEqual(self.invoice.invoice_number, 'INV001')
        self.assertEqual(self.invoice.status, 'DRAFT')


class InsuranceModelTest(TestCase):
    def setUp(self):
        self.user = User.objects.create_user(
            email='insurance@test.com',
            password='testpass123',
            role='PATIENT'
        )
        self.provider = InsuranceProvider.objects.create(
            name='Test Insurance Co',
            provider_id='INS001',
            contact_email='contact@testins.com',
            contact_phone='1234567890',
            address='123 Insurance St'
        )
        self.policy = InsurancePolicy.objects.create(
            patient=self.user,
            provider=self.provider,
            policy_number='POL12345',
            policy_type='INDIVIDUAL',
            coverage_start='2024-01-01'
        )

    def test_insurance_provider_creation(self):
        self.assertEqual(self.provider.name, 'Test Insurance Co')

    def test_insurance_policy_creation(self):
        self.assertEqual(self.policy.policy_number, 'POL12345')


class LabModelTest(TestCase):
    def setUp(self):
        self.category = LabTestCategory.objects.create(name='Blood Tests')
        self.test = LabTest.objects.create(
            name='Complete Blood Count',
            code='CBC001',
            category=self.category,
            specimen_type='BLOOD',
            standard_price=50.00
        )

    def test_lab_test_creation(self):
        self.assertEqual(self.test.name, 'Complete Blood Count')
        self.assertEqual(self.test.code, 'CBC001')


class MedicationModelTest(TestCase):
    def setUp(self):
        self.category = MedicationCategory.objects.create(name='Pain Relief')
        self.medication = Medication.objects.create(
            name='Paracetamol',
            generic_name='Acetaminophen',
            category=self.category,
            dosage_form='Tablet',
            strength='500mg'
        )

    def test_medication_creation(self):
        self.assertEqual(self.medication.name, 'Paracetamol')
        self.assertEqual(self.medication.strength, '500mg')


class MessagingModelTest(TestCase):
    def setUp(self):
        self.user1 = User.objects.create_user(
            email='user1@test.com',
            password='testpass123',
            role='PATIENT'
        )
        self.user2 = User.objects.create_user(
            email='user2@test.com',
            password='testpass123',
            role='DOCTOR'
        )
        self.thread = MessageThread.objects.create(
            subject='Test Thread',
            thread_type='DIRECT',
            created_by=self.user1
        )
        MessageParticipant.objects.create(thread=self.thread, user=self.user1)
        MessageParticipant.objects.create(thread=self.thread, user=self.user2)

    def test_message_thread_creation(self):
        self.assertEqual(self.thread.subject, 'Test Thread')
        self.assertEqual(self.thread.participants.count(), 2)


class DocumentModelTest(TestCase):
    def setUp(self):
        self.user = User.objects.create_user(
            email='doc@test.com',
            password='testpass123',
            role='PATIENT'
        )
        self.category = DocumentCategory.objects.create(name='Medical Reports')
        self.document = MedicalDocument.objects.create(
            patient=self.user,
            category=self.category,
            document_type='LAB_REPORT',
            title='Blood Test Report',
            file_size=1024,
            file_type='application/pdf',
            uploaded_by=self.user
        )

    def test_document_creation(self):
        self.assertEqual(self.document.title, 'Blood Test Report')
        self.assertEqual(self.document.document_type, 'LAB_REPORT')


class TelemedicineModelTest(TestCase):
    def setUp(self):
        self.patient = User.objects.create_user(
            email='telepatient@test.com',
            password='testpass123',
            role='PATIENT'
        )
        self.doctor = User.objects.create_user(
            email='teledoctor@test.com',
            password='testpass123',
            role='DOCTOR'
        )
        self.session = TelemedicineSession.objects.create(
            patient=self.patient,
            doctor=self.doctor,
            session_type='VIDEO',
            status='SCHEDULED',
            scheduled_at='2024-12-01T10:00:00Z'
        )

    def test_telemedicine_session_creation(self):
        self.assertEqual(self.session.session_type, 'VIDEO')
        self.assertEqual(self.session.status, 'SCHEDULED')


class PharmacyModelTest(TestCase):
    def setUp(self):
        self.pharmacy = Pharmacy.objects.create(
            name='Test Pharmacy',
            license_number='PHARM001',
            address='123 Pharmacy St',
            phone='1234567890'
        )

    def test_pharmacy_creation(self):
        self.assertEqual(self.pharmacy.name, 'Test Pharmacy')
        self.assertEqual(self.pharmacy.license_number, 'PHARM001')


class HealthRecordModelTest(TestCase):
    def setUp(self):
        self.user = User.objects.create_user(
            email='health@test.com',
            password='testpass123',
            role='PATIENT'
        )
        self.record = HealthRecord.objects.create(
            patient=self.user,
            record_type='DIAGNOSIS',
            title='Hypertension',
            description='High blood pressure diagnosis',
            recorded_by=self.user,
            effective_date='2024-01-01'
        )

    def test_health_record_creation(self):
        self.assertEqual(self.record.record_type, 'DIAGNOSIS')
        self.assertEqual(self.record.title, 'Hypertension')


class VitalSignsModelTest(TestCase):
    def setUp(self):
        self.user = User.objects.create_user(
            email='vitals@test.com',
            password='testpass123',
            role='PATIENT'
        )
        self.vitals = VitalSigns.objects.create(
            patient=self.user,
            recorded_by=self.user,
            temperature=98.6,
            blood_pressure_systolic=120,
            blood_pressure_diastolic=80,
            heart_rate=72
        )

    def test_vital_signs_creation(self):
        self.assertEqual(self.vitals.temperature, 98.6)
        self.assertEqual(self.vitals.blood_pressure_systolic, 120)


class MedicalAllergyModelTest(TestCase):
    def setUp(self):
        self.user = User.objects.create_user(
            email='allergy@test.com',
            password='testpass123',
            role='PATIENT'
        )
        self.allergy = MedicalAllergy.objects.create(
            patient=self.user,
            allergen='Penicillin',
            severity='SEVERE',
            reaction='Rash and difficulty breathing',
            recorded_by=self.user
        )

    def test_allergy_creation(self):
        self.assertEqual(self.allergy.allergen, 'Penicillin')
        self.assertEqual(self.allergy.severity, 'SEVERE')


class ImmunizationModelTest(TestCase):
    def setUp(self):
        self.user = User.objects.create_user(
            email='immunization@test.com',
            password='testpass123',
            role='PATIENT'
        )
        self.immunization = Immunization.objects.create(
            patient=self.user,
            vaccine_name='COVID-19 Vaccine',
            administered_date='2024-01-01',
            administered_by=self.user
        )

    def test_immunization_creation(self):
        self.assertEqual(self.immunization.vaccine_name, 'COVID-19 Vaccine')


class MedicalHistoryModelTest(TestCase):
    def setUp(self):
        self.user = User.objects.create_user(
            email='history@test.com',
            password='testpass123',
            role='PATIENT'
        )
        self.history = MedicalHistory.objects.create(
            patient=self.user,
            condition='Type 2 Diabetes',
            diagnosis_date='2020-01-01',
            recorded_by=self.user
        )

    def test_medical_history_creation(self):
        self.assertEqual(self.history.condition, 'Type 2 Diabetes')


class SearchAndFilterTest(TestCase):
    def setUp(self):
        self.client = APIClient()
        self.user = User.objects.create_user(
            email='search@test.com',
            password='testpass123',
            role='PATIENT'
        )
        refresh = RefreshToken.for_user(self.user)
        self.token = str(refresh.access_token)
        self.client.credentials(HTTP_AUTHORIZATION=f'Bearer {self.token}')

    def test_search_doctors(self):
        response = self.client.get('/api/doctors/?search=Cardiology')
        self.assertEqual(response.status_code, status.HTTP_200_OK)

    def test_filter_appointments_by_status(self):
        response = self.client.get('/api/appointments/?status=SCHEDULED')
        self.assertEqual(response.status_code, status.HTTP_200_OK)

    def test_filter_reports_by_type(self):
        response = self.client.get('/api/reports/?report_type=LAB')
        self.assertEqual(response.status_code, status.HTTP_200_OK)


class PermissionTest(TestCase):
    def setUp(self):
        self.client = APIClient()
        self.patient = User.objects.create_user(
            email='patient@test.com',
            password='testpass123',
            role='PATIENT'
        )
        self.doctor = User.objects.create_user(
            email='doctor@test.com',
            password='testpass123',
            role='DOCTOR'
        )
        self.admin = User.objects.create_user(
            email='admin@test.com',
            password='testpass123',
            role='ADMIN'
        )

    def test_patient_cannot_access_admin_endpoints(self):
        refresh = RefreshToken.for_user(self.patient)
        self.client.credentials(HTTP_AUTHORIZATION=f'Bearer {refresh.access_token}')
        response = self.client.get('/api/admin/users/')
        self.assertEqual(response.status_code, status.HTTP_403_FORBIDDEN)

    def test_doctor_cannot_access_patient_only_endpoints(self):
        refresh = RefreshToken.for_user(self.doctor)
        self.client.credentials(HTTP_AUTHORIZATION=f'Bearer {refresh.access_token}')
        response = self.client.get('/api/patients/me/')
        self.assertEqual(response.status_code, status.HTTP_403_FORBIDDEN)

    def test_admin_can_access_all_endpoints(self):
        refresh = RefreshToken.for_user(self.admin)
        self.client.credentials(HTTP_AUTHORIZATION=f'Bearer {refresh.access_token}')
        response = self.client.get('/api/admin/users/')
        self.assertEqual(response.status_code, status.HTTP_200_OK)


class ErrorHandlingTest(TestCase):
    def setUp(self):
        self.client = APIClient()

    def test_404_not_found(self):
        response = self.client.get('/api/nonexistent/')
        self.assertEqual(response.status_code, status.HTTP_404_NOT_FOUND)

    def test_invalid_json_body(self):
        response = self.client.post(
            '/api/auth/login/',
            data='invalid json',
            content_type='application/json'
        )
        self.assertIn(response.status_code, [status.HTTP_400_BAD_REQUEST, status.HTTP_415_UNSUPPORTED_MEDIA_TYPE])

    def test_missing_required_fields(self):
        response = self.client.post('/api/auth/register/', {})
        self.assertEqual(response.status_code, status.HTTP_400_BAD_REQUEST)
