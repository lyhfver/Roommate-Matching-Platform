import { y as request } from "./index--Yaq72UP.js";
const getFavorites = (params) => request.get("/favorites", { params });
const addFavorite = (postId) => request.post(`/favorites/${postId}`);
const removeFavorite = (postId) => request.delete(`/favorites/${postId}`);
const getHistory = (params) => request.get("/history", { params });
const createReport = (data) => request.post("/reports", data);
export {
  addFavorite as a,
  getHistory as b,
  createReport as c,
  getFavorites as g,
  removeFavorite as r
};
