import { createRouter, createWebHistory } from 'vue-router'
import { useUserStore } from '@/stores/user'

const routes = [
  {
    path: '/',
    component: () => import('@/layout/MainLayout.vue'),
    children: [
      { path: '', name: 'home', component: () => import('@/views/Home.vue'), meta: { title: '找室友' } },
      { path: 'post/:id', name: 'post-detail', component: () => import('@/views/PostDetail.vue'), meta: { title: '帖子详情' } },
      { path: 'post/new', name: 'post-create', component: () => import('@/views/PostCreate.vue'), meta: { title: '发布招募', auth: true } },
      { path: 'post/edit/:id', name: 'post-edit', component: () => import('@/views/PostCreate.vue'), meta: { title: '编辑帖子', auth: true } },
      { path: 'my-posts', name: 'my-posts', component: () => import('@/views/MyPosts.vue'), meta: { title: '我的帖子', auth: true } },
      { path: 'profile', name: 'profile', component: () => import('@/views/Profile.vue'), meta: { title: '个人中心', auth: true } },
      { path: 'messages', name: 'messages', component: () => import('@/views/Messages.vue'), meta: { title: '消息', auth: true } },
      { path: 'favorites', name: 'favorites', component: () => import('@/views/Favorites.vue'), meta: { title: '我的收藏', auth: true } },
      { path: 'history', name: 'history', component: () => import('@/views/History.vue'), meta: { title: '浏览记录', auth: true } },
      { path: 'user/:id/posts', name: 'user-posts', component: () => import('@/views/UserPosts.vue'), meta: { title: 'TA 的帖子', auth: true } }
    ]
  },
  { path: '/login', name: 'login', component: () => import('@/views/Login.vue'), meta: { title: '登录' } },
  { path: '/register', name: 'register', component: () => import('@/views/Register.vue'), meta: { title: '注册' } },
  { path: '/forgot', name: 'forgot', component: () => import('@/views/ForgotPassword.vue'), meta: { title: '找回密码' } },
  { path: '/admin/login', name: 'admin-login', component: () => import('@/views/admin/AdminLogin.vue'), meta: { title: '运营后台登录' } },
  {
    path: '/admin',
    component: () => import('@/layout/AdminLayout.vue'),
    meta: { admin: true },
    children: [
      { path: '', redirect: '/admin/dashboard' },
      { path: 'dashboard', name: 'admin-dashboard', component: () => import('@/views/admin/Dashboard.vue'), meta: { title: '数据概览', admin: true } },
      { path: 'posts', name: 'admin-posts', component: () => import('@/views/admin/AdminPosts.vue'), meta: { title: '帖子审核', admin: true } },
      { path: 'users', name: 'admin-users', component: () => import('@/views/admin/AdminUsers.vue'), meta: { title: '用户管理', admin: true } },
      { path: 'reports', name: 'admin-reports', component: () => import('@/views/admin/AdminReports.vue'), meta: { title: '举报处理', admin: true } },
      { path: 'logs', name: 'admin-logs', component: () => import('@/views/admin/AdminLogs.vue'), meta: { title: '操作日志', admin: true } }
    ]
  },
  { path: '/:pathMatch(.*)*', redirect: '/' }
]

const router = createRouter({
  history: createWebHistory(),
  routes,
  scrollBehavior: () => ({ top: 0 })
})

// 全局守卫：登录与管理员权限
router.beforeEach((to) => {
  const store = useUserStore()
  document.title = to.meta.title ? `${to.meta.title} · 室友汇` : '室友汇 · 合租室友招募平台'
  if (to.meta.auth && !store.isLogin) {
    return { path: '/login', query: { redirect: to.fullPath } }
  }
  if (to.meta.admin && !store.isAdminLogin) {
    return '/admin/login'
  }
  return true
})

export default router
