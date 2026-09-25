<template>
  <div class="post-card card" @click="$router.push(`/post/${post.id}`)">
    <div class="cover">
      <img v-if="post.coverUrl" :src="post.coverUrl" :alt="post.title" loading="lazy" />
      <div v-else class="cover-empty"><el-icon><Picture /></el-icon></div>
      <span v-if="post.match" class="match-badge" :class="{ 'match-badge--conflict': post.match.genderConflict }">
        <el-icon><Aim /></el-icon>
        {{ post.match.genderConflict ? '性别不符' : `匹配 ${post.match.total}%` }}
      </span>
    </div>

    <div class="body">
      <div class="title-row">
        <h3 class="title">{{ post.title }}</h3>
        <el-tag v-if="post.status !== 1" :type="statusMeta.type" size="small" effect="light">
          {{ statusMeta.text }}
        </el-tag>
      </div>

      <div class="meta">
        <span>{{ formatRegion(post.province, post.city, post.district) }}</span>
        <span v-if="post.metroLine"><el-icon><Position /></el-icon>{{ post.metroLine }}</span>
        <span>{{ post.houseType }}</span>
        <span>入住：{{ post.moveInTime }}</span>
      </div>

      <div class="tags">
        <span v-for="tag in posterTags" :key="tag.id" class="chip chip--brand">{{ tag.name }}</span>
        <span v-if="post.genderRequirement" class="chip chip--warn">{{ genderReqName(post.genderRequirement) }}</span>
      </div>

      <div class="bottom">
        <div class="rent">
          <span class="money">¥{{ Number(post.rent).toLocaleString() }}</span>
          <span class="muted">/月 · {{ post.depositType }}</span>
        </div>
        <div class="stats muted">
          <span><el-icon><View /></el-icon>{{ post.viewCount }}</span>
          <span><el-icon><Star /></el-icon>{{ post.favoriteCount }}</span>
          <span>{{ formatTime(post.createTime) }}</span>
        </div>
      </div>
    </div>
  </div>
</template>

<script setup>
import { computed } from 'vue'
import { formatTime, formatRegion, genderReqName, POST_STATUS } from '@/utils/format'

const props = defineProps({
  post: { type: Object, required: true }
})

const statusMeta = computed(() => POST_STATUS[props.post.status] || { text: '', type: 'info' })
const posterTags = computed(() => props.post.poster?.tags || [])
</script>

<style scoped>
.post-card {
  padding: 0;
  overflow: hidden;
  cursor: pointer;
  transition: box-shadow 0.15s, transform 0.15s;
}

.post-card:hover {
  box-shadow: 0 6px 20px rgba(17, 24, 39, 0.08);
  transform: translateY(-2px);
}

.cover {
  position: relative;
  height: 160px;
  background: #e8ecee;
}

.cover img {
  width: 100%;
  height: 100%;
  object-fit: cover;
  display: block;
}

.cover-empty {
  height: 100%;
  display: flex;
  align-items: center;
  justify-content: center;
  color: var(--text-3);
  font-size: 32px;
}

.match-badge {
  position: absolute;
  top: 10px;
  right: 10px;
  background: rgba(13, 148, 136, 0.92);
  color: #fff;
  font-size: 12px;
  font-weight: 600;
  padding: 3px 10px;
  border-radius: 999px;
  display: inline-flex;
  align-items: center;
  gap: 4px;
}

.match-badge--conflict {
  background: rgba(239, 68, 68, 0.92);
}

.body {
  padding: 14px 16px 12px;
}

.title-row {
  display: flex;
  align-items: flex-start;
  justify-content: space-between;
  gap: 8px;
}

.title {
  margin: 0 0 8px;
  font-size: 15px;
  font-weight: 600;
  line-height: 1.4;
  display: -webkit-box;
  -webkit-line-clamp: 2;
  -webkit-box-orient: vertical;
  overflow: hidden;
}

.meta {
  display: flex;
  flex-wrap: wrap;
  gap: 12px;
  color: var(--text-2);
  font-size: 12px;
  margin-bottom: 10px;
}

.meta span {
  display: inline-flex;
  align-items: center;
  gap: 3px;
}

.tags {
  display: flex;
  flex-wrap: wrap;
  gap: 6px;
  margin-bottom: 12px;
  min-height: 24px;
}

.bottom {
  display: flex;
  align-items: flex-end;
  justify-content: space-between;
  border-top: 1px solid var(--border);
  padding-top: 10px;
}

.stats {
  display: flex;
  gap: 12px;
  font-size: 12px;
}

.stats span {
  display: inline-flex;
  align-items: center;
  gap: 3px;
}
</style>
