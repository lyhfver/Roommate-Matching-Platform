<template>
  <div class="admin-login-page">
    <div class="card admin-login-card">
      <div class="head">
        <img src="/favicon.svg" alt="" />
        <h1>室友汇 · 运营后台</h1>
        <p class="muted">平台运营者登录</p>
      </div>
      <el-form :model="form" :rules="rules" ref="formRef" label-position="top" size="large">
        <el-form-item label="账号" prop="username">
          <el-input v-model="form.username" placeholder="管理员账号" clearable>
            <template #prefix><el-icon><User /></el-icon></template>
          </el-input>
        </el-form-item>
        <el-form-item label="密码" prop="password">
          <el-input v-model="form.password" type="password" placeholder="密码" show-password @keyup.enter="submit">
            <template #prefix><el-icon><Lock /></el-icon></template>
          </el-input>
        </el-form-item>
        <el-button type="primary" size="large" style="width: 100%" :loading="loading" @click="submit">登 录</el-button>
      </el-form>
      <router-link to="/" class="back-link">← 返回用户端</router-link>
    </div>
  </div>
</template>

<script setup>
import { ref } from 'vue'
import { useRouter } from 'vue-router'
import { useUserStore } from '@/stores/user'

const router = useRouter()
const store = useUserStore()
const formRef = ref()
const loading = ref(false)
const form = ref({ username: '', password: '' })
const rules = {
  username: [{ required: true, message: '请输入账号', trigger: 'blur' }],
  password: [{ required: true, message: '请输入密码', trigger: 'blur' }]
}

async function submit() {
  await formRef.value.validate()
  loading.value = true
  try {
    await store.adminLogin(form.value)
    router.push('/admin/dashboard')
  } finally {
    loading.value = false
  }
}
</script>

<style scoped>
.admin-login-page {
  min-height: 100vh;
  display: flex;
  align-items: center;
  justify-content: center;
  background: #0f172a;
  padding: 24px;
}

.admin-login-card {
  width: 380px;
  padding: 32px 36px 24px;
}

.head {
  text-align: center;
  margin-bottom: 22px;
}

.head img {
  width: 40px;
  height: 40px;
}

.head h1 {
  font-size: 19px;
  margin: 8px 0 4px;
}

.head p {
  margin: 0;
  font-size: 13px;
}

.back-link {
  display: block;
  text-align: center;
  margin-top: 14px;
  font-size: 13px;
}
</style>
