<template>
  <div class="auth-page">
    <div class="auth-card card">
      <div class="auth-head">
        <img src="/favicon.svg" alt="" class="auth-logo" />
        <h1>找回密码</h1>
        <p class="muted">验证手机号与密保答案后即可重置密码</p>
      </div>

      <el-steps :active="step" align-center finish-status="success" style="margin-bottom: 24px">
        <el-step title="验证身份" />
        <el-step title="密保验证" />
        <el-step title="重置密码" />
      </el-steps>

      <!-- 第一步：验证手机号 -->
      <el-form v-if="step === 1" :model="form" :rules="rules1" ref="formRef1" label-position="top" size="large">
        <el-form-item label="手机号" prop="phone">
          <el-input v-model="form.phone" placeholder="请输入注册手机号" maxlength="11" clearable>
            <template #prefix><el-icon><Iphone /></el-icon></template>
          </el-input>
        </el-form-item>
        <el-button type="primary" class="submit-btn" size="large" :loading="loadingQuestion" @click="nextStep1">
          下一步
        </el-button>
      </el-form>

      <!-- 第二步：密保问题与答案 -->
      <el-form v-else-if="step === 2" :model="form" :rules="rules2" ref="formRef2" label-position="top" size="large">
        <el-form-item label="密保问题">
          <div class="question-text">{{ question }}</div>
        </el-form-item>
        <el-form-item label="密保答案" prop="securityAnswer">
          <el-input v-model="form.securityAnswer" placeholder="请输入密保答案" maxlength="50" clearable
            @keyup.enter="nextStep2" />
        </el-form-item>
        <el-button type="primary" class="submit-btn" size="large" :loading="verifying" @click="nextStep2">
          下一步
        </el-button>
      </el-form>

      <!-- 第三步：重置密码 -->
      <el-form v-else :model="form" :rules="rules3" ref="formRef3" label-position="top" size="large">
        <el-form-item label="新密码" prop="newPassword">
          <el-input v-model="form.newPassword" type="password" placeholder="6-20 位" show-password />
        </el-form-item>
        <el-form-item label="确认新密码" prop="confirmPassword">
          <el-input v-model="form.confirmPassword" type="password" placeholder="再次输入新密码" show-password
            @keyup.enter="submit" />
        </el-form-item>
        <el-button type="primary" class="submit-btn" size="large" :loading="loading" @click="submit">
          重置密码
        </el-button>
      </el-form>

      <div class="auth-links">
        <router-link to="/login">返回登录</router-link>
      </div>
    </div>
  </div>
</template>

<script setup>
import { ref } from 'vue'
import { useRouter } from 'vue-router'
import { ElMessage } from 'element-plus'
import { getSecurityQuestion, verifySecurityAnswer, resetPassword } from '@/api/auth'

const router = useRouter()
const step = ref(1)
const question = ref('')
const loadingQuestion = ref(false)
const verifying = ref(false)
const loading = ref(false)
const formRef1 = ref()
const formRef2 = ref()
const formRef3 = ref()

const form = ref({ phone: '', securityAnswer: '', newPassword: '', confirmPassword: '' })

const rules1 = {
  phone: [
    { required: true, message: '请输入手机号', trigger: 'blur' },
    { pattern: /^1[3-9]\d{9}$/, message: '手机号格式不正确', trigger: 'blur' }
  ]
}

const rules2 = {
  securityAnswer: [{ required: true, message: '请输入密保答案', trigger: 'blur' }]
}

const validateConfirm = (rule, value, callback) => {
  if (value !== form.value.newPassword) callback(new Error('两次输入的密码不一致'))
  else callback()
}

const rules3 = {
  newPassword: [
    { required: true, message: '请输入新密码', trigger: 'blur' },
    { min: 6, max: 20, message: '密码长度需为 6-20 位', trigger: 'blur' }
  ],
  confirmPassword: [{ required: true, validator: validateConfirm, trigger: 'blur' }]
}

/** 第一步：校验手机号并加载密保问题 */
async function nextStep1() {
  await formRef1.value.validate()
  loadingQuestion.value = true
  try {
    const res = await getSecurityQuestion(form.value.phone)
    question.value = res.data
    step.value = 2
  } finally {
    loadingQuestion.value = false
  }
}

/** 第二步：验证密保答案，通过后进入重置密码 */
async function nextStep2() {
  await formRef2.value.validate()
  verifying.value = true
  try {
    await verifySecurityAnswer({
      phone: form.value.phone,
      securityAnswer: form.value.securityAnswer
    })
    step.value = 3
  } finally {
    verifying.value = false
  }
}

/** 第三步：重置密码 */
async function submit() {
  await formRef3.value.validate()
  loading.value = true
  try {
    await resetPassword({
      phone: form.value.phone,
      securityAnswer: form.value.securityAnswer,
      newPassword: form.value.newPassword
    })
    ElMessage.success('密码重置成功，请使用新密码登录')
    router.push('/login')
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

.question-text {
  width: 100%;
  padding: 8px 12px;
  background: var(--brand-light);
  color: var(--brand-dark);
  border-radius: 8px;
  font-weight: 500;
  margin-bottom: 10px;
}
</style>
