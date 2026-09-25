<template>
  <div class="main-layout">
    <header class="topbar">
      <div class="topbar-inner">
        <router-link to="/" class="logo">
          <img src="/favicon.svg" alt="室友汇" class="logo-icon" />
          <span class="logo-text">室友汇</span>
          <span class="logo-sub">合租室友招募平台</span>
        </router-link>

        <nav class="nav">
          <router-link to="/" class="nav-item" :class="{ active: isHome }">找室友</router-link>
          <template v-if="store.isLogin">
            <router-link to="/post/new" class="nav-item">发布招募</router-link>
            <router-link to="/my-posts" class="nav-item">我的帖子</router-link>
            <router-link to="/favorites" class="nav-item">收藏</router-link>
            <router-link to="/history" class="nav-item">浏览记录</router-link>
            <router-link to="/messages" class="nav-item">
              消息
              <span v-if="unread > 0" class="unread-badge">{{ unread > 99 ? '99+' : unread }}</span>
            </router-link>
          </template>
        </nav>

        <div class="topbar-right">
          <template v-if="store.isLogin">
            <el-dropdown trigger="click" @command="onCommand">
              <div class="user-entry">
                <UserAvatar :user="store.userInfo" :size="30" />
                <span class="nickname">{{ store.userInfo?.nickname }}</span>
              </div>
              <template #dropdown>
                <el-dropdown-menu>
                  <el-dropdown-item command="profile">
                    <el-icon><User /></el-icon>个人中心
                  </el-dropdown-item>
                  <el-dropdown-item command="my-posts">
                    <el-icon><Document /></el-icon>我的帖子
                  </el-dropdown-item>
                  <el-dropdown-item command="logout" divided>
                    <el-icon><SwitchButton /></el-icon>退出登录
                  </el-dropdown-item>
                </el-dropdown-menu>
              </template>
            </el-dropdown>
          </template>
          <template v-else>
            <router-link to="/login"><el-button plain>登录</el-button></router-link>
            <router-link to="/register"><el-button type="primary">免费注册</el-button></router-link>
          </template>
        </div>
      </div>
    </header>

    <main class="main-content">
      <router-view />
    </main>

    <footer class="footer">
      室友汇 · 以人为中心的合租室友匹配平台 — 发帖需上传租赁合同/房东授权，平台审核后展示
    </footer>
  </div>
</template>

<script setup>
import { ref, computed, onMounted, onUnmounted } from 'vue'
import { useRoute, useRouter } from 'vue-router'
import { ElMessageBox } from 'element-plus'
import { useUserStore } from '@/stores/user'
import { getUnreadCount } from '@/api/message'
import UserAvatar from '@/components/UserAvatar.vue'

const route = useRoute()
const router = useRouter()
const store = useUserStore()
const unread = ref(0)

const isHome = computed(() => route.path === '/')

async function loadUnread() {
  if (!store.isLogin) return
  try {
    const res = await getUnreadCount()
    unread.value = res.data
  } catch {
    /* 忽略轮询错误 */
  }
}

let timer = null
onMounted(() => {
  loadUnread()
  timer = setInterval(loadUnread, 30000)
})
onUnmounted(() => clearInterval(timer))

async function onCommand(command) {
  if (command === 'logout') {
    await ElMessageBox.confirm('确定退出登录吗？', '提示', { type: 'warning' })
    store.logout()
    router.push('/')
  } else {
    router.push({ name: command })
  }
}
</script>

<style scoped>
.main-layout {
  min-height: 100%;
  display: flex;
  flex-direction: column;
}

.topbar {
  background: #fff;
  border-bottom: 1px solid var(--border);
  position: sticky;
  top: 0;
  z-index: 100;
}

.topbar-inner {
  max-width: 1080px;
  margin: 0 auto;
  height: 60px;
  padding: 0 16px;
  display: flex;
  align-items: center;
  gap: 24px;
}

.logo {
  display: flex;
  align-items: center;
  gap: 8px;
}

.logo-icon {
  width: 28px;
  height: 28px;
}

.logo-text {
  font-size: 19px;
  font-weight: 800;
  color: var(--text-1);
}

.logo-sub {
  font-size: 12px;
  color: var(--text-3);
  margin-top: 4px;
}

.nav {
  display: flex;
  align-items: center;
  gap: 4px;
  flex: 1;
}

.nav-item {
  position: relative;
  padding: 6px 12px;
  border-radius: 8px;
  color: var(--text-2);
  font-size: 14px;
  transition: all 0.15s;
}

.nav-item:hover {
  background: var(--bg);
  color: var(--brand-dark);
}

.nav-item.active {
  color: var(--brand-dark);
  font-weight: 600;
  background: var(--brand-light);
}

.unread-badge {
  position: absolute;
  top: -2px;
  right: -2px;
  min-width: 16px;
  height: 16px;
  padding: 0 4px;
  border-radius: 8px;
  background: #ef4444;
  color: #fff;
  font-size: 10px;
  line-height: 16px;
  text-align: center;
}

.topbar-right {
  display: flex;
  align-items: center;
  gap: 10px;
}

.user-entry {
  display: flex;
  align-items: center;
  gap: 8px;
  cursor: pointer;
  padding: 4px 8px;
  border-radius: 8px;
}

.user-entry:hover {
  background: var(--bg);
}

.nickname {
  font-size: 14px;
  color: var(--text-1);
  max-width: 100px;
  overflow: hidden;
  text-overflow: ellipsis;
  white-space: nowrap;
}

.main-content {
  flex: 1;
}

.footer {
  text-align: center;
  color: var(--text-3);
  font-size: 12px;
  padding: 20px 16px;
  border-top: 1px solid var(--border);
  background: #fff;
}
</style>
