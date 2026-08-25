import api from './api'

export const getProfile = async () => {
  const res = await api.get('/patients/me/')
  return res.data
}

export const updateProfile = async (data) => {
  const res = await api.patch('/patients/me/', data)
  return res.data
}

export const getDoctors = async (params = {}) => {
  const res = await api.get('/patients/doctors/', { params })
  return res.data
}

export const getDoctorDetail = async (id) => {
  const res = await api.get(`/patients/doctors/${id}/`)
  return res.data
}

export const getAppointments = async (params = {}) => {
  const res = await api.get('/appointments/', { params })
  return res.data
}

export const getAppointmentDetail = async (id) => {
  const res = await api.get(`/appointments/${id}/`)
  return res.data
}

export const bookAppointment = async (data) => {
  const res = await api.post('/appointments/', data)
  return res.data
}

export const cancelAppointment = async (id) => {
  const res = await api.patch(`/appointments/${id}/cancel/`)
  return res.data
}

export const rescheduleAppointment = async (id, data) => {
  const res = await api.patch(`/appointments/${id}/`, data)
  return res.data
}

export const getAvailableSlots = async (doctorId, date) => {
  const res = await api.get('/appointments/available-slots/', { params: { doctor_id: doctorId, date } })
  return res.data
}

export const getTimeline = async () => {
  const res = await api.get('/appointments/')
  return res.data
}

export const getPrescriptions = async (params = {}) => {
  const res = await api.get('/prescriptions/', { params })
  return res.data
}

export const getPrescriptionDetail = async (id) => {
  const res = await api.get(`/prescriptions/${id}/`)
  return res.data
}

export const getReports = async (params = {}) => {
  const res = await api.get('/reports/', { params })
  return res.data
}

export const getReportDetail = async (id) => {
  const res = await api.get(`/reports/${id}/`)
  return res.data
}

export const uploadReport = async (formData) => {
  const res = await api.post('/reports/', formData, {
    headers: { 'Content-Type': 'multipart/form-data' },
  })
  return res.data
}

export const deleteReport = async (id) => {
  const res = await api.delete(`/reports/${id}/`)
  return res.data
}

export const getFollowups = async (params = {}) => {
  const res = await api.get('/followups/', { params })
  return res.data
}

export const getNotifications = async (params = {}) => {
  const res = await api.get('/notifications/', { params })
  return res.data
}

export const markNotificationRead = async (id) => {
  const res = await api.patch(`/notifications/${id}/`, { is_read: true })
  return res.data
}

export const markAllNotificationsRead = async () => {
  const res = await api.post('/notifications/mark-all-read/')
  return res.data
}

export const submitFeedback = async (data) => {
  const res = await api.post('/feedback/', data)
  return res.data
}
