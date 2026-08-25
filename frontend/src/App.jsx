import React from 'react'
import { Routes, Route, Navigate } from 'react-router-dom'
import { useAuth } from './context/AuthContext'
import PatientLayout from './layouts/PatientLayout'
import DoctorLayout from './layouts/DoctorLayout'
import AdminLayout from './layouts/AdminLayout'
import LandingPage from './pages/public/LandingPage'
import LoginPage from './pages/auth/LoginPage'
import RegisterPage from './pages/auth/RegisterPage'
import PatientDashboard from './pages/patient/PatientDashboard'
import PatientProfile from './pages/patient/PatientProfile'
import PatientDoctors from './pages/patient/PatientDoctors'
import PatientDoctorDetail from './pages/patient/PatientDoctorDetail'
import PatientAppointments from './pages/patient/PatientAppointments'
import PatientAppointmentDetail from './pages/patient/PatientAppointmentDetail'
import PatientBookAppointment from './pages/patient/PatientBookAppointment'
import PatientTimeline from './pages/patient/PatientTimeline'
import PatientPrescriptions from './pages/patient/PatientPrescriptions'
import PatientPrescriptionDetail from './pages/patient/PatientPrescriptionDetail'
import PatientReports from './pages/patient/PatientReports'
import PatientReportDetail from './pages/patient/PatientReportDetail'
import PatientFollowups from './pages/patient/PatientFollowups'
import PatientNotifications from './pages/patient/PatientNotifications'
import PatientSettings from './pages/patient/PatientSettings'
import DoctorDashboard from './pages/doctor/DoctorDashboard'
import DoctorProfile from './pages/doctor/DoctorProfile'
import DoctorAvailability from './pages/doctor/DoctorAvailability'
import DoctorAppointments from './pages/doctor/DoctorAppointments'
import DoctorAppointmentDetail from './pages/doctor/DoctorAppointmentDetail'
import DoctorPatients from './pages/doctor/DoctorPatients'
import DoctorPatientDetail from './pages/doctor/DoctorPatientDetail'
import DoctorConsultation from './pages/doctor/DoctorConsultation'
import DoctorPrescriptions from './pages/doctor/DoctorPrescriptions'
import DoctorFollowups from './pages/doctor/DoctorFollowups'
import DoctorNotifications from './pages/doctor/DoctorNotifications'
import DoctorSettings from './pages/doctor/DoctorSettings'
import AdminDashboard from './pages/admin/AdminDashboard'
import AdminUsers from './pages/admin/AdminUsers'
import AdminDoctors from './pages/admin/AdminDoctors'
import AdminSpecializations from './pages/admin/AdminSpecializations'
import AdminAppointments from './pages/admin/AdminAppointments'
import AdminReports from './pages/admin/AdminReports'
import AdminFeedback from './pages/admin/AdminFeedback'
import AdminAnalytics from './pages/admin/AdminAnalytics'
import AdminAuditLogs from './pages/admin/AdminAuditLogs'
import AdminSettings from './pages/admin/AdminSettings'
import LoadingSpinner from './components/common/LoadingSpinner'

function ProtectedRoute({ children, roles }) {
  const { user, loading } = useAuth()
  if (loading) return <div className="flex items-center justify-center h-screen"><LoadingSpinner size="lg" /></div>
  if (!user) return <Navigate to="/login" replace />
  if (roles && !roles.includes(user.role)) return <Navigate to="/" replace />
  return children
}

function PublicRoute({ children }) {
  const { user, loading } = useAuth()
  if (loading) return <div className="flex items-center justify-center h-screen"><LoadingSpinner size="lg" /></div>
  if (user) {
    if (user.role === 'ADMIN') return <Navigate to="/admin/dashboard" replace />
    if (user.role === 'DOCTOR') return <Navigate to="/doctor/dashboard" replace />
    return <Navigate to="/patient/dashboard" replace />
  }
  return children
}

function RoleLayout({ children, role }) {
  if (role === 'patient') return <PatientLayout>{children}</PatientLayout>
  if (role === 'doctor') return <DoctorLayout>{children}</DoctorLayout>
  if (role === 'admin') return <AdminLayout>{children}</AdminLayout>
  return children
}

export default function App() {
  return (
    <Routes>
      <Route path="/" element={<PublicRoute><LandingPage /></PublicRoute>} />
      <Route path="/login" element={<PublicRoute><LoginPage /></PublicRoute>} />
      <Route path="/register" element={<PublicRoute><RegisterPage /></PublicRoute>} />
      <Route path="/about" element={<PublicRoute><LandingPage /></PublicRoute>} />

      <Route path="/patient" element={<ProtectedRoute roles={['PATIENT']}><RoleLayout role="patient" /></ProtectedRoute>}>
        <Route index element={<Navigate to="dashboard" replace />} />
        <Route path="dashboard" element={<PatientDashboard />} />
        <Route path="profile" element={<PatientProfile />} />
        <Route path="doctors" element={<PatientDoctors />} />
        <Route path="doctors/:id" element={<PatientDoctorDetail />} />
        <Route path="appointments" element={<PatientAppointments />} />
        <Route path="appointments/:id" element={<PatientAppointmentDetail />} />
        <Route path="book-appointment" element={<PatientBookAppointment />} />
        <Route path="timeline" element={<PatientTimeline />} />
        <Route path="prescriptions" element={<PatientPrescriptions />} />
        <Route path="prescriptions/:id" element={<PatientPrescriptionDetail />} />
        <Route path="reports" element={<PatientReports />} />
        <Route path="reports/:id" element={<PatientReportDetail />} />
        <Route path="followups" element={<PatientFollowups />} />
        <Route path="notifications" element={<PatientNotifications />} />
        <Route path="settings" element={<PatientSettings />} />
      </Route>

      <Route path="/doctor" element={<ProtectedRoute roles={['DOCTOR']}><RoleLayout role="doctor" /></ProtectedRoute>}>
        <Route index element={<Navigate to="dashboard" replace />} />
        <Route path="dashboard" element={<DoctorDashboard />} />
        <Route path="profile" element={<DoctorProfile />} />
        <Route path="availability" element={<DoctorAvailability />} />
        <Route path="appointments" element={<DoctorAppointments />} />
        <Route path="appointments/:id" element={<DoctorAppointmentDetail />} />
        <Route path="patients" element={<DoctorPatients />} />
        <Route path="patients/:id" element={<DoctorPatientDetail />} />
        <Route path="consultation/:id" element={<DoctorConsultation />} />
        <Route path="prescriptions" element={<DoctorPrescriptions />} />
        <Route path="followups" element={<DoctorFollowups />} />
        <Route path="notifications" element={<DoctorNotifications />} />
        <Route path="settings" element={<DoctorSettings />} />
      </Route>

      <Route path="/admin" element={<ProtectedRoute roles={['ADMIN']}><RoleLayout role="admin" /></ProtectedRoute>}>
        <Route index element={<Navigate to="dashboard" replace />} />
        <Route path="dashboard" element={<AdminDashboard />} />
        <Route path="users" element={<AdminUsers />} />
        <Route path="doctors" element={<AdminDoctors />} />
        <Route path="specializations" element={<AdminSpecializations />} />
        <Route path="appointments" element={<AdminAppointments />} />
        <Route path="reports" element={<AdminReports />} />
        <Route path="feedback" element={<AdminFeedback />} />
        <Route path="analytics" element={<AdminAnalytics />} />
        <Route path="audit-logs" element={<AdminAuditLogs />} />
        <Route path="settings" element={<AdminSettings />} />
      </Route>

      <Route path="*" element={<div className="flex items-center justify-center h-screen text-slate-500">404 - Page Not Found</div>} />
    </Routes>
  )
}
