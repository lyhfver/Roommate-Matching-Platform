import request from '@/utils/request'

export const getFavorites = (params) => request.get('/favorites', { params })
export const addFavorite = (postId) => request.post(`/favorites/${postId}`)
export const removeFavorite = (postId) => request.delete(`/favorites/${postId}`)

export const getHistory = (params) => request.get('/history', { params })

export const createReport = (data) => request.post('/reports', data)
