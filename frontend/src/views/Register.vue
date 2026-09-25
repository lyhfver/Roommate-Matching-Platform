<template>
  <div class="auth-page">
    <div class="auth-card card">
      <div class="auth-head">
        <img src="/favicon.svg" alt="" class="auth-logo" />
        <h1>注册账号</h1>
        <p class="muted">手机号注册 · 设置密保便于找回密码</p>
      </div>

      <el-form :model="form" :rules="rules" ref="formRef" label-position="top" size="large">
        <el-form-item label="手机号" prop="phone">
          <el-input v-model="form.phone" placeholder="请输入手机号" maxlength="11" clearable />
        </el-form-item>
        <el-form-item label="昵称" prop="nickname">
          <el-input v-model="form.nickname" placeholder="2-20 个字符" maxlength="20" clearable />
        </el-form-item>
        <el-form-item label="性别" prop="gender">
          <el-radio-group v-model="form.gender">
            <el-radio-button :value="1">男</el-radio-button>
            <el-radio-button :value="2">女</el-radio-button>
            <el-radio-button :value="0">保密</el-radio-button>
          </el-radio-group>
        </el-form-item>
        <el-form-item label="密码" prop="password">
          <el-input v-model="form.password" type="password" placeholder="6-20 位" show-password />
        </el-form-item>
        <el-form-item label="确认密码" prop="confirmPassword">
          <el-input v-model="form.confirmPassword" type="password" placeholder="再次输入密码" show-password />
        </el-form-item>
        <el-form-item label="密保问题" prop="securityQuestion">
          <el-select v-model="form.securityQuestion" placeholder="选择密保问题" style="width: 100%">
            <el-option label="你母亲的姓名是？" value="你母亲的姓名是？" />
            <el-option label="你父亲的姓名是？" value="你父亲的姓名是？" />
            <el-option label="你最喜欢的城市是？" value="你最喜欢的城市是？" />
            <el-option label="你的小学名称是？" value="你的小学名称是？" />
          </el-select>
        </el-form-item>
        <el-form-item label="密保答案" prop="securityAnswer">
          <el-input v-model="form.securityAnswer" placeholder="用于找回密码，请牢记" maxlength="50" clearable />
        </el-form-item>
        <el-button type="primary" class="submit-btn" size="large" :loading="loading" @click="submit">
          注 册
        </el-button>
      </el-form>

      <div class="auth-links">
        <span class="muted">已有账号？</span>
        <router-link to="/login">去登录</router-link>
      </div>
    </div>
  </div>
</template>

<script setup>
import { ref } from 'vue'
import { useRouter } from 'vue-router'
import { ElMessage } from 'element-plus'
import { register } from '@/api/auth'
import { useUserStore } from '@/stores/user'

const router = useRouter()
const store = useUserStore()

const formRef = ref()
const loading = ref(false)
const form = ref({
  phone: '',
  nickname: '',
  gender: 0,
  password: '',
  confirmPassword: '',
  securityQuestion: '',
  securityAnswer: ''
})

const validateConfirm = (rule, value, callback) => {
  if (value !== form.value.password) callback(new Error('两次输入的密码不一致'))
  else callback()
}

const rules = {
  phone: [
    { required: true, message: '请输入手机号', trigger: 'blur' },
    { pattern: /^1[3-9]\d{9}$/, message: '手机号格式不正确', trigger: 'blur' }
  ],
  nickname: [
    { required: true, message: '请输入昵称', trigger: 'blur' },
    { min: 2, max: 20, message: '昵称长度需为 2-20 个字符', trigger: 'blur' }
  ],
  password: [
    { required: true, message: '请输入密码', trigger: 'blur' },
    { min: 6, max: 20, message: '密码长度需为 6-20 位', trigger: 'blur' }
  ],
  confirmPassword: [{ required: true, validator: validateConfirm, trigger: 'blur' }],
  securityQuestion: [{ required: true, message: '请选择密保问题', trigger: 'change' }],
  securityAnswer: [{ required: true, message: '请填写密保答案', trigger: 'blur' }]
}

async function submit() {
  await formRef.value.validate()
  loading.value = true
  try {
    const res = await register({
      phone: form.value.phone,
      nickname: form.value.nickname,
      gender: form.value.gender,
      password: form.value.password,
      securityQuestion: form.value.securityQuestion,
      securityAnswer: form.value.securityAnswer
    })
    store.token = res.data.token
    store.userInfo = res.data.user
    localStorage.setItem('rm_token', res.data.token)
    localStorage.setItem('rm_user', JSON.stringify(res.data.user))
    ElMessage.success('注册成功，欢迎加入室友汇！')
    router.push('/')
  } finally {
    loading.value = false
  }
}
</script>

<style scoped>
.auth-page {
  min-height: 100vh;
  display: flex;
  align-items: center;
  justify-content: center;
  background: var(--bg);
  padding: 24px;
}

.auth-card {
  width: 420px;
  padding: 32px 36px 24px;
}

.auth-head {
  text-align: center;
  margin-bottom: 20px;
}

.auth-logo {
  width: 44px;
  height: 44px;
}

.auth-head h1 {
  margin: 8px 0 4px;
  font-size: 22px;
}

.auth-head p {
  margin: 0;
  font-size: 13px;
}

.submit-btn {
  width: 100%;
  margin-top: 4px;
}

.auth-links {
  margin-top: 16px;
  text-align: center;
  font-size: 13px;
}
</style>
