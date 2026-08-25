import api from './api'

export const login = async (email, password) => {
  const res = await api.post('/auth/login/', { email, password })
  return res.data
}

export const register = async (userData) => {
  const res = await api.post('/auth/register/', userData)
  return res.data
}

export const logout = async () => {
  const res = await api.post('/auth/logout/')
  return res.data
}

export const getProfile = async () => {
  const res = await api.get('/accounts/me/')
  return res.data
}

export const refreshToken = async (refresh) => {
  const res = await api.post('/auth/refresh/', { refresh })
  return res.data
}
