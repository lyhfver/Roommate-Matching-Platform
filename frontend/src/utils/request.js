import axios from 'axios'
import { ElMessage } from 'element-plus'
import { useUserStore } from '@/stores/user'
import router from '@/router'

const request = axios.create({
  baseURL: '/api',
  timeout: 15000
})

// 请求拦截：按接口路径携带对应角色的 token（管理端 /admin 用管理员 token，其余用用户 token）
request.interceptors.request.use((config) => {
  const store = useUserStore()
  const token = config.url.startsWith('/admin') ? store.adminToken : store.token
  if (token) {
    config.headers.Authorization = `Bearer ${token}`
  }
  return config
})

// 响应拦截：统一错误处理
request.interceptors.response.use(
  (response) => {
    const res = response.data
    if (res.code !== 200) {
      ElMessage.error(res.message || '操作失败')
      return Promise.reject(new Error(res.message || '操作失败'))
    }
    return res
  },
  (error) => {
    const status = error.response?.status
    const message = error.response?.data?.message
    const current = router.currentRoute.value
    if (status === 401) {
      const store = useUserStore()
      if (current.path.startsWith('/admin')) {
        // 管理端登录态失效：清管理员 token，回后台登录页
        store.adminLogout()
        ElMessage.warning('管理员登录已过期，请重新登录')
        router.push('/admin/login')
      } else {
        // 用户端登录态失效：清用户 token，回登录页
        store.logout()
        ElMessage.warning('登录已过期，请重新登录')
        if (current.path !== '/login') {
          router.push({ path: '/login', query: { redirect: current.fullPath } })
        }
      }
    } else {
      ElMessage.error(message || '网络异常，请稍后重试')
    }
    return Promise.reject(error)
  }
)

export default request
