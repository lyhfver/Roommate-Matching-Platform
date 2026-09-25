<template>
  <div class="page-container">
    <div class="page-title">我的帖子</div>

    <el-tabs v-model="activeStatus" @tab-change="load">
      <el-tab-pane label="全部" :name="'all'" />
      <el-tab-pane label="待审核" :name="'0'" />
      <el-tab-pane label="招募中" :name="'1'" />
      <el-tab-pane label="已驳回" :name="'2'" />
      <el-tab-pane label="已下架" :name="'3'" />
      <el-tab-pane label="已过期" :name="'4'" />
    </el-tabs>

    <div v-loading="loading">
      <div class="mine-list">
        <div v-for="post in posts" :key="post.id" class="mine-item card">
          <div class="mine-cover" @click="$router.push(`/post/${post.id}`)">
            <img v-if="post.coverUrl" :src="post.coverUrl" alt="" />
            <div v-else class="cover-empty"><el-icon><Picture /></el-icon></div>
          </div>
          <div class="mine-body" @click="$router.push(`/post/${post.id}`)">
            <div class="mine-title-row">
              <span class="mine-title">{{ post.title }}</span>
              <el-tag :type="POST_STATUS[post.status].type" effect="light" size="small">
                {{ POST_STATUS[post.status].text }}
              </el-tag>
            </div>
            <div class="mine-meta muted">
              ¥{{ Number(post.rent).toLocaleString() }}/月 · {{ formatRegion(post.province, post.city, post.district) }} · {{ post.houseType }} ·
              {{ formatTime(post.createTime) }}
            </div>
            <div v-if="post.rejectReason" class="reject-reason">
              <el-icon><WarningFilled /></el-icon> {{ post.rejectReason }}
            </div>
          </div>
          <div class="mine-actions">
            <el-button size="small" @click="$router.push(`/post/${post.id}`)">查看</el-button>
            <el-button v-if="[0, 1, 2].includes(post.status)" size="small" type="primary" plain
              @click="$router.push(`/post/edit/${post.id}`)">编辑</el-button>
            <el-button v-if="[0, 1].includes(post.status)" size="small" type="danger" plain
              @click="offline(post)">下架</el-button>
          </div>
        </div>
      </div>

      <el-empty v-if="!loading && posts.length === 0" description="暂无帖子">
        <el-button type="primary" @click="$router.push('/post/new')">发布招募</el-button>
      </el-empty>

      <div v-if="total > size" class="pager">
        <el-pagination background layout="prev, pager, next" :total="total" :page-size="size"
          :current-page="page" @current-change="onPageChange" />
      </div>
    </div>
  </div>
</template>

<script setup>
import { ref, onMounted } from 'vue'
import { ElMessage, ElMessageBox } from 'element-plus'
import { getMyPosts, offlinePost } from '@/api/post'
import { formatTime, formatRegion, POST_STATUS } from '@/utils/format'

const activeStatus = ref('all')
const posts = ref([])
const total = ref(0)
const page = ref(1)
const size = 10
const loading = ref(false)

async function load() {
  loading.value = true
  try {
    const res = await getMyPosts({
      page: page.value,
      size,
      status: activeStatus.value === 'all' ? undefined : Number(activeStatus.value)
    })
    posts.value = res.data.records
    total.value = res.data.total
  } finally {
    loading.value = false
  }
}

function onPageChange(p) {
  page.value = p
  load()
}

async function offline(post) {
  await ElMessageBox.confirm('下架后帖子将不再公开展示，确定下架吗？', '下架帖子', { type: 'warning' })
  await offlinePost(post.id)
  ElMessage.success('已下架')
  load()
}

onMounted(load)
</script>

<style scoped>
.mine-list {
  display: flex;
  flex-direction: column;
  gap: 12px;
}

.mine-item {
  display: flex;
  align-items: center;
  gap: 16px;
  padding: 12px 16px;
}

.mine-cover {
  width: 120px;
  height: 84px;
  border-radius: 8px;
  overflow: hidden;
  flex-shrink: 0;
  cursor: pointer;
  background: #e8ecee;
}

.mine-cover img {
  width: 100%;
  height: 100%;
  object-fit: cover;
}

.cover-empty {
  height: 100%;
  display: flex;
  align-items: center;
  justify-content: center;
  color: var(--text-3);
}

.mine-body {
  flex: 1;
  min-width: 0;
  cursor: pointer;
}

.mine-title-row {
  display: flex;
  align-items: center;
  gap: 8px;
  margin-bottom: 6px;
}

.mine-title {
  font-weight: 600;
  font-size: 14px;
  overflow: hidden;
  text-overflow: ellipsis;
  white-space: nowrap;
}

.mine-meta {
  font-size: 12px;
}

.reject-reason {
  margin-top: 6px;
  font-size: 12px;
  color: #dc2626;
  display: flex;
  align-items: center;
  gap: 4px;
}

.mine-actions {
  display: flex;
  flex-direction: column;
  gap: 6px;
  flex-shrink: 0;
}

.pager {
  display: flex;
  justify-content: center;
  margin-top: 24px;
}
</style>
