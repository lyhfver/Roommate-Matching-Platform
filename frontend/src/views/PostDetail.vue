<template>
  <div class="page-container detail-page" v-loading="loading">
    <template v-if="post">
      <!-- 面包屑 -->
      <div class="crumb">
        <router-link to="/">找室友</router-link>
        <span class="sep">/</span>
        <span class="muted">{{ post.title }}</span>
      </div>

      <div class="detail-grid">
        <!-- 左列：房源信息 -->
        <div class="main-col">
          <div class="card head-card">
            <h1 class="post-title">{{ post.title }}</h1>
            <div class="post-meta">
              <el-tag :type="statusMeta.type" effect="light">{{ post.statusName }}</el-tag>
              <span class="muted">发布于 {{ formatTime(post.createTime) }}</span>
              <span class="muted">浏览 {{ post.viewCount }}</span>
              <span class="muted">收藏 {{ post.favoriteCount }}</span>
            </div>
            <div class="rent-row">
              <span class="money">¥{{ Number(post.rent).toLocaleString() }}</span>
              <span class="muted">/月 · {{ post.depositType }}</span>
            </div>
            <div v-if="post.rejectReason" class="reject-tip">
              <el-icon><WarningFilled /></el-icon> {{ post.rejectReason }}
            </div>
          </div>

          <!-- 房源照片 -->
          <div class="card">
            <h3 class="section-title">房源照片</h3>
            <div class="photo-grid">
              <div v-for="(img, i) in post.roomImages" :key="img" class="photo-item" @click="preview(i)">
                <el-image :src="img" fit="cover" lazy>
                  <template #error>
                    <div class="img-error"><el-icon><Picture /></el-icon></div>
                  </template>
                </el-image>
              </div>
            </div>
          </div>

          <!-- 房源信息 -->
          <div class="card">
            <h3 class="section-title">房源信息</h3>
            <el-descriptions :column="2" border>
              <el-descriptions-item label="所在地区">{{ formatRegion(post.province, post.city, post.district) }}</el-descriptions-item>
              <el-descriptions-item label="详细地址">{{ post.address }}</el-descriptions-item>
              <el-descriptions-item label="户型">{{ post.houseType }}</el-descriptions-item>
              <el-descriptions-item label="地铁">{{ post.metroLine || '—' }}</el-descriptions-item>
              <el-descriptions-item label="性别要求">
                <el-tag size="small" :type="post.genderRequirement ? 'warning' : 'info'" effect="light">
                  {{ genderReqName(post.genderRequirement) }}
                </el-tag>
              </el-descriptions-item>
              <el-descriptions-item label="入住时间">{{ post.moveInTime }}</el-descriptions-item>
              <el-descriptions-item label="帖子有效期至">{{ post.validUntil }}</el-descriptions-item>
            </el-descriptions>
          </div>

          <!-- 房间与室友期望 -->
          <div class="card">
            <h3 class="section-title">出租房间</h3>
            <p class="desc-text">{{ post.roomDesc }}</p>
            <h3 class="section-title" style="margin-top: 20px">室友期望</h3>
            <p class="desc-text">{{ post.roommateExpectation || '暂无特别说明' }}</p>
          </div>

          <!-- 合租合法性证明 -->
          <div class="card">
            <h3 class="section-title">
              合租合法性证明
              <el-tooltip content="为保障合租合法合规，发帖人已上传租赁合同或房东书面授权，平台已审核" placement="top">
                <el-icon class="legal-icon"><QuestionFilled /></el-icon>
              </el-tooltip>
            </h3>
            <div class="photo-grid">
              <div v-for="(img, i) in post.contractImages" :key="img" class="photo-item contract-item"
                @click="previewContract(i)">
                <el-image :src="img" fit="cover" lazy>
                  <template #error>
                    <div class="img-error"><el-icon><Document /></el-icon></div>
                  </template>
                </el-image>
                <span class="watermark-tip">已加水印 · 点击查看</span>
              </div>
            </div>
          </div>
        </div>

        <!-- 右列：发帖人 + 匹配度 + 操作 -->
        <div class="side-col">
          <div class="card poster-card">
            <div class="poster-head">
              <UserAvatar :user="post.poster" :size="44" />
              <div class="poster-info">
                <div class="poster-name">
                  {{ post.poster.nickname }}
                  <el-tooltip v-if="post.poster.realNameVerified === 1" content="已实名认证" placement="top">
                    <el-icon class="verified"><CircleCheckFilled /></el-icon>
                  </el-tooltip>
                </div>
                <div class="muted">性别：{{ genderName(post.poster.gender) }}</div>
              </div>
            </div>
            <div class="poster-tags">
              <span v-for="tag in post.poster.tags" :key="tag.id" class="chip chip--brand">{{ tag.name }}</span>
            </div>
            <div v-if="post.poster.bio" class="poster-bio muted">{{ post.poster.bio }}</div>
          </div>

          <!-- 匹配度 -->
          <div class="card">
            <h3 class="section-title">匹配度</h3>
            <MatchPanel :match="post.match" :is-owner="post.isOwner" />
          </div>

          <!-- 操作 -->
          <div class="card action-card">
            <template v-if="store.isLogin && !post.isOwner">
              <el-button type="primary" size="large" style="width: 100%" @click="openChat">
                <el-icon><ChatDotRound /></el-icon>私信 TA
              </el-button>
              <el-button size="large" style="width: 100%; margin: 10px 0 0" :type="post.favorited ? 'warning' : 'default'"
                @click="toggleFavorite">
                <el-icon><StarFilled v-if="post.favorited" /><Star v-else /></el-icon>
                {{ post.favorited ? '已收藏' : '收藏帖子' }}
              </el-button>
              <el-button size="large" style="width: 100%; margin: 10px 0 0" @click="openReport">
                <el-icon><Warning /></el-icon>举报
              </el-button>
            </template>
            <template v-else-if="!store.isLogin">
              <el-button type="primary" size="large" style="width: 100%" @click="$router.push('/login')">
                登录后私信 / 收藏
              </el-button>
            </template>
            <template v-else>
              <div class="owner-tip">这是你发布的帖子</div>
              <el-button size="large" style="width: 100%; margin-top: 10px"
                @click="$router.push(`/post/edit/${post.id}`)">编辑帖子</el-button>
              <el-button v-if="[0, 1].includes(post.status)" size="large" style="width: 100%; margin-top: 10px"
                @click="offlineMyPost">下架帖子</el-button>
            </template>
          </div>
        </div>
      </div>
    </template>

    <!-- 图片预览 -->
    <el-image-viewer v-if="previewVisible" :url-list="previewList" :initial-index="previewIndex"
      @close="previewVisible = false" />
  </div>
</template>

<script setup>
import { ref, computed, onMounted } from 'vue'
import { useRoute, useRouter } from 'vue-router'
import { ElMessage, ElMessageBox } from 'element-plus'
import { getPost, offlinePost } from '@/api/post'
import { addFavorite, removeFavorite, createReport } from '@/api/collect'
import { useUserStore } from '@/stores/user'
import { formatTime, formatRegion, genderName, genderReqName, POST_STATUS } from '@/utils/format'
import UserAvatar from '@/components/UserAvatar.vue'
import MatchPanel from '@/components/MatchPanel.vue'

const route = useRoute()
const router = useRouter()
const store = useUserStore()

const loading = ref(false)
const post = ref(null)
const previewVisible = ref(false)
const previewIndex = ref(0)
const previewList = ref([])

const statusMeta = computed(() => POST_STATUS[post.value?.status] || { text: '', type: 'info' })

async function load() {
  loading.value = true
  try {
    const res = await getPost(route.params.id)
    post.value = res.data
  } finally {
    loading.value = false
  }
}

function preview(i) {
  previewList.value = post.value?.roomImages || []
  previewIndex.value = i
  previewVisible.value = true
}

function previewContract(i) {
  previewList.value = post.value?.contractImages || []
  previewIndex.value = i
  previewVisible.value = true
}

async function toggleFavorite() {
  if (post.value.favorited) {
    await removeFavorite(post.value.id)
    post.value.favorited = false
    post.value.favoriteCount = Math.max(0, post.value.favoriteCount - 1)
    ElMessage.success('已取消收藏')
  } else {
    await addFavorite(post.value.id)
    post.value.favorited = true
    post.value.favoriteCount += 1
    ElMessage.success('收藏成功')
  }
}

function openChat() {
  router.push({ path: '/messages', query: { peerId: post.value.poster.id, postId: post.value.id } })
}

async function openReport() {
  const { value } = await ElMessageBox.prompt('请描述举报原因（虚假房源 / 诈骗信息等）', '举报帖子', {
    confirmButtonText: '提交举报',
    cancelButtonText: '取消',
    inputType: 'textarea',
    inputPlaceholder: '例如：照片与实际情况不符，疑似虚假房源',
    inputValidator: (v) => (v && v.trim().length >= 2 ? true : '请填写至少 2 个字的举报原因')
  })
  await createReport({ type: 1, targetId: post.value.id, reason: value.trim() })
}

async function offlineMyPost() {
  await ElMessageBox.confirm('下架后帖子将不再公开展示，确定下架吗？', '下架帖子', { type: 'warning' })
  await offlinePost(post.value.id)
  ElMessage.success('帖子已下架')
  load()
}

onMounted(load)
</script>

<style scoped>
.crumb {
  margin-bottom: 14px;
  font-size: 13px;
  display: flex;
  gap: 6px;
}

.sep {
  color: var(--text-3);
}

.detail-grid {
  display: grid;
  grid-template-columns: 1fr 330px;
  gap: 16px;
  align-items: start;
}

@media (max-width: 900px) {
  .detail-grid {
    grid-template-columns: 1fr;
  }
}

.main-col {
  display: flex;
  flex-direction: column;
  gap: 16px;
}

.side-col {
  display: flex;
  flex-direction: column;
  gap: 16px;
  position: sticky;
  top: 76px;
}

.post-title {
  margin: 0 0 10px;
  font-size: 20px;
  font-weight: 700;
}

.post-meta {
  display: flex;
  align-items: center;
  gap: 14px;
  font-size: 12px;
  margin-bottom: 12px;
}

.rent-row {
  display: flex;
  align-items: baseline;
  gap: 6px;
}

.reject-tip {
  margin-top: 12px;
  padding: 8px 12px;
  background: #fee2e2;
  color: #b91c1c;
  border-radius: 8px;
  font-size: 13px;
  display: flex;
  align-items: center;
  gap: 6px;
}

.section-title {
  margin: 0 0 14px;
  font-size: 15px;
  font-weight: 700;
  display: flex;
  align-items: center;
  gap: 6px;
}

.legal-icon {
  color: var(--text-3);
  cursor: help;
}

.photo-grid {
  display: grid;
  grid-template-columns: repeat(3, 1fr);
  gap: 10px;
}

.photo-item {
  position: relative;
  aspect-ratio: 4 / 3;
  border-radius: 10px;
  overflow: hidden;
  cursor: zoom-in;
  border: 1px solid var(--border);
}

.photo-item :deep(.el-image) {
  width: 100%;
  height: 100%;
}

.img-error {
  height: 100%;
  display: flex;
  align-items: center;
  justify-content: center;
  color: var(--text-3);
  background: #eef1f2;
}

.watermark-tip {
  position: absolute;
  left: 0;
  right: 0;
  bottom: 0;
  background: rgba(17, 24, 39, 0.65);
  color: #fff;
  font-size: 11px;
  text-align: center;
  padding: 3px 0;
}

.desc-text {
  margin: 0;
  line-height: 1.8;
  color: var(--text-2);
  white-space: pre-wrap;
}

.poster-card .poster-head {
  display: flex;
  gap: 12px;
  align-items: center;
  margin-bottom: 12px;
}

.poster-name {
  font-size: 15px;
  font-weight: 700;
  display: flex;
  align-items: center;
  gap: 4px;
}

.verified {
  color: var(--brand);
}

.poster-tags {
  display: flex;
  flex-wrap: wrap;
  gap: 6px;
  margin-bottom: 10px;
}

.poster-bio {
  font-size: 12px;
  line-height: 1.6;
}

.owner-tip {
  text-align: center;
  color: var(--text-3);
  font-size: 13px;
}
</style>
