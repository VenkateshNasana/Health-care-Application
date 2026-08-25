import api from './api'

export const getProfile = async () => {
  const res = await api.get('/doctors/me/')
  return res.data
}

export const updateProfile = async (data) => {
  const res = await api.patch('/doctors/me/', data)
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

export const updateAppointment = async (id, data) => {
  const res = await api.patch(`/appointments/${id}/`, data)
  return res.data
}

export const getPatients = async (params = {}) => {
  const res = await api.get('/appointments/', { params })
  return res.data
}

export const getPatientDetail = async (id) => {
  const res = await api.get(`/patients/me/`)
  return res.data
}

export const createConsultation = async (data) => {
  const res = await api.post('/consultations/', data)
  return res.data
}

export const getConsultations = async (params = {}) => {
  const res = await api.get('/consultations/', { params })
  return res.data
}

export const createPrescription = async (data) => {
  const res = await api.post('/prescriptions/', data)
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

export const getFollowups = async (params = {}) => {
  const res = await api.get('/followups/', { params })
  return res.data
}

export const createFollowup = async (data) => {
  const res = await api.post('/followups/', data)
  return res.data
}

export const getNotifications = async (params = {}) => {
  const res = await api.get('/notifications/', { params })
  return res.data
}

export const addAvailability = async (doctorId, data) => {
  const res = await api.post(`/doctors/${doctorId}/availability/`, data)
  return res.data
}

export const getAvailability = async (doctorId) => {
  const res = await api.get(`/doctors/${doctorId}/availability/`)
  return res.data
}
