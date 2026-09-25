<template>
  <div class="page-container">
    <div class="page-title">个人中心</div>

    <div class="profile-layout">
      <!-- 左侧：信息卡 -->
      <div class="side card">
        <div class="me-head">
          <UserAvatar :user="store.userInfo" :size="64" />
          <div class="me-info">
            <div class="me-name">
              {{ store.userInfo?.nickname }}
              <el-tooltip v-if="store.userInfo?.realNameVerified === 1" content="已实名认证" placement="top">
                <el-icon class="verified"><CircleCheckFilled /></el-icon>
              </el-tooltip>
            </div>
            <div class="muted">手机号：{{ maskPhone(store.userInfo?.phone) }}</div>
            <div class="muted">性别：{{ genderName(store.userInfo?.gender) }}</div>
          </div>
        </div>
        <el-divider />
        <div class="tag-title">我的生活方式标签</div>
        <div class="my-tags">
          <span v-for="tag in store.tags" :key="tag.id" class="chip chip--brand">{{ tag.name }}</span>
          <span v-if="!store.tags.length" class="muted">未设置</span>
        </div>
        <div class="me-actions">
          <el-button size="small" @click="$router.push('/my-posts')"><el-icon><Document /></el-icon>我的帖子</el-button>
          <el-button size="small" @click="$router.push('/favorites')"><el-icon><Star /></el-icon>我的收藏</el-button>
        </div>
      </div>

      <!-- 右侧：编辑区 -->
      <div class="main card">
        <el-tabs v-model="activeTab">
          <!-- 基本资料 -->
          <el-tab-pane label="基本资料" name="profile">
            <el-form :model="profileForm" :rules="profileRules" ref="profileRef" label-width="90px" style="max-width: 520px">
              <el-form-item label="头像">
                <div class="avatar-upload">
                  <UserAvatar :user="avatarUser" :size="64" />
                  <div>
                    <el-upload :show-file-list="false" :http-request="(opt) => uploadAvatar(opt)" accept="image/*">
                      <el-button size="small">更换头像</el-button>
                    </el-upload>
                    <div class="muted upload-tip">支持 jpg/png/webp，≤5MB</div>
                  </div>
                </div>
              </el-form-item>
              <el-form-item label="昵称" prop="nickname">
                <el-input v-model="profileForm.nickname" maxlength="20" />
              </el-form-item>
              <el-form-item label="性别">
                <el-radio-group v-model="profileForm.gender">
                  <el-radio-button :value="1">男</el-radio-button>
                  <el-radio-button :value="2">女</el-radio-button>
                  <el-radio-button :value="0">保密</el-radio-button>
                </el-radio-group>
              </el-form-item>
              <el-form-item label="个人简介">
                <el-input v-model="profileForm.bio" type="textarea" :rows="3" maxlength="200" show-word-limit
                  placeholder="介绍一下自己，帮助室友了解你" />
              </el-form-item>
              <el-form-item>
                <el-button type="primary" :loading="savingProfile" @click="saveProfile">保存资料</el-button>
              </el-form-item>
            </el-form>
          </el-tab-pane>

          <!-- 生活方式标签 -->
          <el-tab-pane label="生活方式标签" name="tags">
            <div class="tag-edit-intro">
              标签是室友匹配的核心数据，建议如实填写。每个维度选择一个，可随时修改。
            </div>
            <div v-for="group in tagGroups" :key="group.dimension" class="tag-group">
              <div class="tag-group-name">{{ group.dimensionName }}</div>
              <div class="tag-group-body">
                <span v-for="tag in group.tags" :key="tag.id" class="chip chip--clickable chip--lg"
                  :class="{ 'chip--active': selectedTagIds.includes(tag.id) }" @click="toggleTag(tag.id)">
                  {{ tag.name }}
                </span>
              </div>
            </div>
            <el-button type="primary" :loading="savingTags" @click="saveTags">保存标签</el-button>
          </el-tab-pane>

          <!-- 实名认证 -->
          <el-tab-pane label="实名认证" name="realname">
            <template v-if="store.userInfo?.realNameVerified === 1">
              <el-result icon="success" title="已完成实名认证">
                <template #sub-title>
                  <div>姓名：{{ store.userInfo.realName }}</div>
                  <div>身份证号：{{ maskIdCard(store.userInfo.idCard) }}</div>
                </template>
              </el-result>
            </template>
            <template v-else>
              <el-alert type="warning" :closable="false" show-icon style="margin-bottom: 16px">
                实名认证信息仅用于平台风控，验证通过后不可修改
              </el-alert>
              <el-form :model="realNameForm" :rules="realNameRules" ref="realNameRef" label-width="90px"
                style="max-width: 520px">
                <el-form-item label="真实姓名" prop="realName">
                  <el-input v-model="realNameForm.realName" placeholder="与身份证一致" maxlength="30" />
                </el-form-item>
                <el-form-item label="身份证号" prop="idCard">
                  <el-input v-model="realNameForm.idCard" placeholder="18 位身份证号" maxlength="18" />
                </el-form-item>
                <el-form-item>
                  <el-button type="primary" :loading="savingRealName" @click="saveRealName">提交认证</el-button>
                </el-form-item>
              </el-form>
            </template>
          </el-tab-pane>

          <!-- 修改密码 -->
          <el-tab-pane label="修改密码" name="password">
            <el-form :model="pwdForm" :rules="pwdRules" ref="pwdRef" label-width="90px" style="max-width: 520px">
              <el-form-item label="原密码" prop="oldPassword">
                <el-input v-model="pwdForm.oldPassword" type="password" show-password />
              </el-form-item>
              <el-form-item label="新密码" prop="newPassword">
                <el-input v-model="pwdForm.newPassword" type="password" show-password placeholder="6-20 位" />
              </el-form-item>
              <el-form-item label="确认密码" prop="confirmPassword">
                <el-input v-model="pwdForm.confirmPassword" type="password" show-password />
              </el-form-item>
              <el-form-item>
                <el-button type="primary" :loading="savingPwd" @click="savePassword">修改密码</el-button>
              </el-form-item>
            </el-form>
          </el-tab-pane>
        </el-tabs>
      </div>
    </div>
  </div>
</template>

<script setup>
import { ref, computed, onMounted } from 'vue'
import { ElMessage } from 'element-plus'
import { useUserStore } from '@/stores/user'
import { updateProfile, realNameVerify, updateMyTags, changePassword } from '@/api/user'
import { getTagGroups } from '@/api/post'
import { uploadImage } from '@/api/upload'
import { genderName } from '@/utils/format'
import UserAvatar from '@/components/UserAvatar.vue'

const store = useUserStore()
const activeTab = ref('profile')

// 基本资料
const profileRef = ref()
const savingProfile = ref(false)
const profileForm = ref({ nickname: '', gender: 0, bio: '' })
const profileRules = {
  nickname: [
    { required: true, message: '请输入昵称', trigger: 'blur' },
    { min: 2, max: 20, message: '昵称长度需为 2-20 个字符', trigger: 'blur' }
  ]
}
const avatarUser = computed(() => ({
  id: store.userInfo?.id,
  nickname: store.userInfo?.nickname,
  avatar: profileForm.value.avatar || store.userInfo?.avatar
}))

// 标签
const tagGroups = ref([])
const selectedTagIds = ref([])
const savingTags = ref(false)

// 实名
const realNameRef = ref()
const savingRealName = ref(false)
const realNameForm = ref({ realName: '', idCard: '' })
const realNameRules = {
  realName: [{ required: true, message: '请输入真实姓名', trigger: 'blur' }],
  idCard: [
    { required: true, message: '请输入身份证号', trigger: 'blur' },
    { pattern: /^\d{17}[0-9Xx]$/, message: '身份证号格式不正确', trigger: 'blur' }
  ]
}

// 密码
const pwdRef = ref()
const savingPwd = ref(false)
const pwdForm = ref({ oldPassword: '', newPassword: '', confirmPassword: '' })
const validateConfirm = (rule, value, callback) => {
  if (value !== pwdForm.value.newPassword) callback(new Error('两次输入的密码不一致'))
  else callback()
}
const pwdRules = {
  oldPassword: [{ required: true, message: '请输入原密码', trigger: 'blur' }],
  newPassword: [
    { required: true, message: '请输入新密码', trigger: 'blur' },
    { min: 6, max: 20, message: '密码长度需为 6-20 位', trigger: 'blur' }
  ],
  confirmPassword: [{ required: true, validator: validateConfirm, trigger: 'blur' }]
}

function maskPhone(phone) {
  if (!phone) return ''
  return phone.replace(/^(\d{3})\d{4}(\d{4})$/, '$1****$2')
}

function maskIdCard(id) {
  if (!id) return ''
  return id.replace(/^(\d{4})\d{10}(\w{4})$/, '$1**********$2')
}

function toggleTag(id) {
  const idx = selectedTagIds.value.indexOf(id)
  if (idx >= 0) selectedTagIds.value.splice(idx, 1)
  else selectedTagIds.value.push(id)
}

async function saveProfile() {
  await profileRef.value.validate()
  savingProfile.value = true
  try {
    const res = await updateProfile(profileForm.value)
    store.setUser(res.data)
    ElMessage.success('资料已保存')
  } finally {
    savingProfile.value = false
  }
}

async function uploadAvatar(option) {
  const res = await uploadImage(option.file, 'avatar')
  profileForm.value.avatar = res.data.url
}

async function saveTags() {
  if (!selectedTagIds.value.length) {
    ElMessage.warning('请至少选择一个标签')
    return
  }
  savingTags.value = true
  try {
    await updateMyTags(selectedTagIds.value)
    await store.fetchTags()
    ElMessage.success('标签已保存，匹配度将按新标签计算')
  } finally {
    savingTags.value = false
  }
}

async function saveRealName() {
  await realNameRef.value.validate()
  savingRealName.value = true
  try {
    const res = await realNameVerify(realNameForm.value)
    store.setUser(res.data)
    ElMessage.success('实名认证成功')
  } finally {
    savingRealName.value = false
  }
}

async function savePassword() {
  await pwdRef.value.validate()
  savingPwd.value = true
  try {
    await changePassword(pwdForm.value)
    ElMessage.success('密码修改成功，下次登录请使用新密码')
    pwdForm.value = { oldPassword: '', newPassword: '', confirmPassword: '' }
  } finally {
    savingPwd.value = false
  }
}

onMounted(async () => {
  if (!store.userInfo) await store.fetchMe()
  profileForm.value = {
    nickname: store.userInfo?.nickname || '',
    gender: store.userInfo?.gender ?? 0,
    bio: store.userInfo?.bio || '',
    avatar: store.userInfo?.avatar || ''
  }
  await store.fetchTags()
  selectedTagIds.value = store.tags.map((t) => t.id)
  const res = await getTagGroups()
  tagGroups.value = res.data
})
</script>

<style scoped>
.profile-layout {
  display: grid;
  grid-template-columns: 300px 1fr;
  gap: 16px;
  align-items: start;
}

@media (max-width: 800px) {
  .profile-layout {
    grid-template-columns: 1fr;
  }
}

.me-head {
  display: flex;
  gap: 14px;
  align-items: center;
}

.me-name {
  font-size: 17px;
  font-weight: 700;
  display: flex;
  align-items: center;
  gap: 4px;
}

.verified {
  color: var(--brand);
}

.tag-title {
  font-size: 13px;
  color: var(--text-2);
  margin-bottom: 8px;
}

.my-tags {
  display: flex;
  flex-wrap: wrap;
  gap: 6px;
  min-height: 24px;
}

.me-actions {
  margin-top: 16px;
  display: flex;
  gap: 8px;
}

.avatar-upload {
  display: flex;
  align-items: center;
  gap: 16px;
}

.upload-tip {
  font-size: 12px;
  margin-top: 6px;
}

.tag-edit-intro {
  background: var(--brand-light);
  color: var(--brand-dark);
  border-radius: 8px;
  padding: 10px 14px;
  font-size: 13px;
  margin-bottom: 20px;
}

.tag-group {
  margin-bottom: 18px;
}

.tag-group-name {
  font-weight: 600;
  font-size: 14px;
  margin-bottom: 8px;
}

.tag-group-body {
  display: flex;
  flex-wrap: wrap;
  gap: 8px;
}

.chip--lg {
  font-size: 13px;
  padding: 5px 16px;
}
</style>
