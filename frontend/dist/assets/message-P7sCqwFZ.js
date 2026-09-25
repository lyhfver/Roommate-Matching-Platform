import { y as request } from "./index--Yaq72UP.js";
const getConversations = () => request.get("/messages/conversations");
const getConversation = (peerId, params) => request.get(`/messages/conversation/${peerId}`, { params });
const sendMessage = (data) => request.post("/messages", data);
const getUnreadCount = () => request.get("/messages/unread-count");
export {
  getConversations as a,
  getConversation as b,
  getUnreadCount as g,
  sendMessage as s
};
