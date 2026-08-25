import api from './api'

export const getDashboardStats = async () => {
  const res = await api.get('/core/dashboard/')
  return res.data
}

export const getUsers = async (params = {}) => {
  const res = await api.get('/core/users/', { params })
  return res.data
}

export const updateUser = async (id, data) => {
  const res = await api.patch(`/core/users/${id}/`, data)
  return res.data
}

export const getDoctors = async (params = {}) => {
  const res = await api.get('/core/doctors/', { params })
  return res.data
}

export const createDoctor = async (data) => {
  const res = await api.post('/core/doctors/create/', data)
  return res.data
}

export const updateDoctor = async (id, data) => {
  const res = await api.patch(`/core/doctors/${id}/`, data)
  return res.data
}

export const getSpecializations = async (params = {}) => {
  const res = await api.get('/core/specializations/', { params })
  return res.data
}

export const createSpecialization = async (data) => {
  const res = await api.post('/core/specializations/create/', data)
  return res.data
}

export const updateSpecialization = async (id, data) => {
  const res = await api.patch(`/core/specializations/${id}/`, data)
  return res.data
}

export const deleteSpecialization = async (id) => {
  const res = await api.delete(`/core/specializations/${id}/delete/`)
  return res.data
}

export const getAppointments = async (params = {}) => {
  const res = await api.get('/core/appointments/', { params })
  return res.data
}

export const getFeedback = async (params = {}) => {
  const res = await api.get('/core/feedback/', { params })
  return res.data
}

export const getReports = async (params = {}) => {
  const res = await api.get('/core/reports/', { params })
  return res.data
}

export const getAnalytics = async (params = {}) => {
  const res = await api.get('/core/analytics/', { params })
  return res.data
}

export const getAuditLogs = async (params = {}) => {
  const res = await api.get('/audit/logs/', { params })
  return res.data
}
