import { y as request } from "./index--Yaq72UP.js";
const getTagGroups = () => request.get("/tags");
const getPosts = (params) => request.get("/posts", { params });
const getPost = (id) => request.get(`/posts/${id}`);
const getMyPosts = (params) => request.get("/posts/mine", { params });
const createPost = (data) => request.post("/posts", data);
const updatePost = (id, data) => request.put(`/posts/${id}`, data);
const offlinePost = (id) => request.delete(`/posts/${id}/offline`);
export {
  getPosts as a,
  getPost as b,
  createPost as c,
  getMyPosts as d,
  getTagGroups as g,
  offlinePost as o,
  updatePost as u
};
