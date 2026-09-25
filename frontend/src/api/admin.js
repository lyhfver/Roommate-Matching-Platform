import request from '@/utils/request'

export const adminLoginApi = (data) => request.post('/auth/admin/login', data)

export const getAdminInfo = () => request.get('/admin/info')
export const getStats = (days = 7) => request.get('/admin/stats', { params: { days } })

export const getAdminPosts = (params) => request.get('/admin/posts', { params })
export const getAdminPost = (id) => request.get(`/admin/posts/${id}`)
export const approvePost = (id) => request.post(`/admin/posts/${id}/approve`)
export const rejectPost = (id, reason) => request.post(`/admin/posts/${id}/reject`, { reason })
export const adminOfflinePost = (id, reason) =>
  request.post(`/admin/posts/${id}/offline`, { reason })

export const getAdminUsers = (params) => request.get('/admin/users', { params })
export const banUser = (id, reason) => request.post(`/admin/users/${id}/ban`, { reason })
export const unbanUser = (id) => request.post(`/admin/users/${id}/unban`)

export const getAdminReports = (params) => request.get('/admin/reports', { params })
export const handleReport = (id, result) => request.post(`/admin/reports/${id}/handle`, { result })
export const ignoreReport = (id, reason) => request.post(`/admin/reports/${id}/ignore`, { reason })

export const getAdminLogs = (params) => request.get('/admin/logs', { params })
