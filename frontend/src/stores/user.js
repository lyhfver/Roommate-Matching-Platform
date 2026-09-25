import { defineStore } from 'pinia'
import { login, adminLogin } from '@/api/auth'
import { getMe, getMyTags } from '@/api/user'

/**
 * 登录态管理（用户端 + 管理端）
 */
export const useUserStore = defineStore('user', {
  state: () => ({
    token: localStorage.getItem('rm_token') || '',
    userInfo: JSON.parse(localStorage.getItem('rm_user') || 'null'),
    tags: [],
    adminToken: localStorage.getItem('rm_admin_token') || '',
    adminInfo: JSON.parse(localStorage.getItem('rm_admin') || 'null')
  }),

  getters: {
    isLogin: (state) => !!state.token,
    isAdminLogin: (state) => !!state.adminToken
  },

  actions: {
    async login(form) {
      const res = await login(form)
      this.token = res.data.token
      this.userInfo = res.data.user
      localStorage.setItem('rm_token', this.token)
      localStorage.setItem('rm_user', JSON.stringify(this.userInfo))
      await this.fetchTags()
    },

    async adminLogin(form) {
      const res = await adminLogin(form)
      this.adminToken = res.data.token
      this.adminInfo = res.data.admin
      localStorage.setItem('rm_admin_token', this.adminToken)
      localStorage.setItem('rm_admin', JSON.stringify(this.adminInfo))
    },

    async fetchMe() {
      const res = await getMe()
      this.userInfo = res.data
      localStorage.setItem('rm_user', JSON.stringify(this.userInfo))
    },

    async fetchTags() {
      try {
        const res = await getMyTags()
        this.tags = res.data || []
      } catch {
        this.tags = []
      }
    },

    setUser(user) {
      this.userInfo = user
      localStorage.setItem('rm_user', JSON.stringify(user))
    },

    logout() {
      this.token = ''
      this.userInfo = null
      this.tags = []
      localStorage.removeItem('rm_token')
      localStorage.removeItem('rm_user')
    },

    adminLogout() {
      this.adminToken = ''
      this.adminInfo = null
      localStorage.removeItem('rm_admin_token')
      localStorage.removeItem('rm_admin')
    }
  }
})
