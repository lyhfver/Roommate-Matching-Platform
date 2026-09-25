import { y as request } from "./index--Yaq72UP.js";
const getStats = (days = 7) => request.get("/admin/stats", { params: { days } });
const getAdminPosts = (params) => request.get("/admin/posts", { params });
const getAdminPost = (id) => request.get(`/admin/posts/${id}`);
const approvePost = (id) => request.post(`/admin/posts/${id}/approve`);
const rejectPost = (id, reason) => request.post(`/admin/posts/${id}/reject`, { reason });
const adminOfflinePost = (id, reason) => request.post(`/admin/posts/${id}/offline`, { reason });
const getAdminUsers = (params) => request.get("/admin/users", { params });
const banUser = (id, reason) => request.post(`/admin/users/${id}/ban`, { reason });
const unbanUser = (id) => request.post(`/admin/users/${id}/unban`);
const getAdminReports = (params) => request.get("/admin/reports", { params });
const handleReport = (id, result) => request.post(`/admin/reports/${id}/handle`, { result });
const ignoreReport = (id, reason) => request.post(`/admin/reports/${id}/ignore`, { reason });
const getAdminLogs = (params) => request.get("/admin/logs", { params });
export {
  getAdminPosts as a,
  getAdminPost as b,
  approvePost as c,
  adminOfflinePost as d,
  getAdminUsers as e,
  banUser as f,
  getStats as g,
  getAdminReports as h,
  handleReport as i,
  ignoreReport as j,
  getAdminLogs as k,
  rejectPost as r,
  unbanUser as u
};
