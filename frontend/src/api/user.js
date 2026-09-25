import request from '@/utils/request'

export const getMe = () => request.get('/user/me')
export const getUserBrief = (id) => request.get(`/users/${id}`)
export const getUserPosts = (id, params) => request.get(`/users/${id}/posts`, { params })
export const updateProfile = (data) => request.put('/user/profile', data)
export const realNameVerify = (data) => request.put('/user/realname', data)
export const getMyTags = () => request.get('/user/tags')
export const updateMyTags = (tagIds) => request.put('/user/tags', { tagIds })
export const changePassword = (data) => request.put('/user/password', data)
