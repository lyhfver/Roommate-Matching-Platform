import request from '@/utils/request'

/** 标签字典（按维度分组） */
export const getTagGroups = () => request.get('/tags')

/** 帖子列表（筛选参数见 PostQuery） */
export const getPosts = (params) => request.get('/posts', { params })

/** 帖子详情 */
export const getPost = (id) => request.get(`/posts/${id}`)

/** 我的帖子 */
export const getMyPosts = (params) => request.get('/posts/mine', { params })

/** 发布帖子 */
export const createPost = (data) => request.post('/posts', data)

/** 编辑帖子 */
export const updatePost = (id, data) => request.put(`/posts/${id}`, data)

/** 下架帖子 */
export const offlinePost = (id) => request.delete(`/posts/${id}/offline`)
