import { y as request } from "./index--Yaq72UP.js";
const uploadImage = (file, purpose) => {
  const form = new FormData();
  form.append("file", file);
  form.append("purpose", purpose);
  return request.post("/upload/image", form, {
    headers: { "Content-Type": "multipart/form-data" }
  });
};
export {
  uploadImage as u
};
