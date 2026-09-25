import request from '@/utils/request'

export const register = (data) => request.post('/auth/register', data)
export const login = (data) => request.post('/auth/login', data)
export const adminLogin = (data) => request.post('/auth/admin/login', data)
export const getSecurityQuestion = (phone) =>
  request.get('/auth/security-question', { params: { phone } })
export const verifySecurityAnswer = (data) => request.post('/auth/verify-security-answer', data)
export const resetPassword = (data) => request.post('/auth/reset-password', data)
