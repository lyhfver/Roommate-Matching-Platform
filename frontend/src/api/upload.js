import request from '@/utils/request'

/** 上传图片 purpose: room / contract / avatar */
export const uploadImage = (file, purpose) => {
  const form = new FormData()
  form.append('file', file)
  form.append('purpose', purpose)
  return request.post('/upload/image', form, {
    headers: { 'Content-Type': 'multipart/form-data' }
  })
}
