<template>
  <div class="admin-layout">
    <aside class="admin-side">
      <div class="admin-logo">
        <img src="/favicon.svg" alt="" />
        <span>运营后台</span>
      </div>
      <nav class="admin-nav">
        <router-link to="/admin/dashboard" class="nav-link">
          <el-icon><DataAnalysis /></el-icon>数据概览
        </router-link>
        <router-link to="/admin/posts" class="nav-link">
          <el-icon><DocumentChecked /></el-icon>帖子审核
        </router-link>
        <router-link to="/admin/users" class="nav-link">
          <el-icon><User /></el-icon>用户管理
        </router-link>
        <router-link to="/admin/reports" class="nav-link">
          <el-icon><Warning /></el-icon>举报处理
        </router-link>
        <router-link to="/admin/logs" class="nav-link">
          <el-icon><Tickets /></el-icon>操作日志
        </router-link>
      </nav>
    </aside>

    <div class="admin-main">
      <header class="admin-topbar">
        <span class="admin-title">{{ route.meta.title }}</span>
        <div class="admin-user">
          <span class="admin-nickname">{{ store.adminInfo?.nickname }}</span>
          <el-button size="small" plain @click="logout">退出</el-button>
        </div>
      </header>
      <main class="admin-content">
        <router-view />
      </main>
    </div>
  </div>
</template>

<script setup>
import { useRoute, useRouter } from 'vue-router'
import { ElMessageBox } from 'element-plus'
import { useUserStore } from '@/stores/user'

const route = useRoute()
const router = useRouter()
const store = useUserStore()

async function logout() {
  await ElMessageBox.confirm('确定退出运营后台吗？', '提示', { type: 'warning' })
  store.adminLogout()
  router.push('/admin/login')
}
</script>

<style scoped>
.admin-layout {
  display: flex;
  min-height: 100vh;
}

.admin-side {
  width: 200px;
  background: #0f172a;
  color: #cbd5e1;
  flex-shrink: 0;
  display: flex;
  flex-direction: column;
}

.admin-logo {
  display: flex;
  align-items: center;
  gap: 8px;
  padding: 18px 20px;
  font-size: 16px;
  font-weight: 700;
  color: #fff;
}

.admin-logo img {
  width: 26px;
  height: 26px;
}

.admin-nav {
  display: flex;
  flex-direction: column;
  padding: 8px 12px;
  gap: 4px;
}

.nav-link {
  display: flex;
  align-items: center;
  gap: 8px;
  padding: 10px 12px;
  border-radius: 8px;
  color: #cbd5e1;
  font-size: 14px;
  transition: all 0.15s;
}

.nav-link:hover {
  background: rgba(255, 255, 255, 0.08);
  color: #fff;
}

.nav-link.router-link-active {
  background: var(--brand);
  color: #fff;
  font-weight: 600;
}

.admin-main {
  flex: 1;
  display: flex;
  flex-direction: column;
  min-width: 0;
}

.admin-topbar {
  height: 56px;
  background: #fff;
  border-bottom: 1px solid var(--border);
  display: flex;
  align-items: center;
  justify-content: space-between;
  padding: 0 24px;
}

.admin-title {
  font-size: 16px;
  font-weight: 700;
}

.admin-user {
  display: flex;
  align-items: center;
  gap: 10px;
}

.admin-nickname {
  font-size: 14px;
  color: var(--text-2);
}

.admin-content {
  flex: 1;
  padding: 20px 24px;
  overflow-y: auto;
}
</style>
