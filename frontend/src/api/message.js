import request from '@/utils/request'

export const getConversations = () => request.get('/messages/conversations')
export const getConversation = (peerId, params) =>
  request.get(`/messages/conversation/${peerId}`, { params })
export const sendMessage = (data) => request.post('/messages', data)
export const getUnreadCount = () => request.get('/messages/unread-count')
