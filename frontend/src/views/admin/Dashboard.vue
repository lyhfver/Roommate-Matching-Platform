<template>
  <div v-loading="loading">
    <!-- 统计卡片 -->
    <div class="stat-grid">
      <div v-for="s in statCards" :key="s.label" class="stat-card card">
        <div class="stat-value" :style="{ color: s.color }">{{ s.value }}</div>
        <div class="stat-label">{{ s.label }}</div>
      </div>
    </div>

    <div class="chart-grid">
      <!-- 发帖趋势 -->
      <div class="card">
        <h3 class="section-title">近 {{ days }} 天发帖趋势</h3>
        <div class="bars">
          <div v-for="item in stats.trend" :key="item.date" class="bar-col">
            <div class="bar-value">{{ item.count }}</div>
            <div class="bar-track">
              <div class="bar-fill" :style="{ height: barHeight(item.count) }"></div>
            </div>
            <div class="bar-date">{{ item.date }}</div>
          </div>
        </div>
      </div>

      <!-- 匹配权重 -->
      <div class="card">
        <h3 class="section-title">匹配维度权重</h3>
        <p class="muted weight-desc">来自系统配置 match.weights，匹配引擎按此加权计算</p>
        <div v-for="(weight, dim) in stats.matchWeights" :key="dim" class="weight-row">
          <span class="weight-name">{{ DIM_NAMES[dim] || dim }}</span>
          <el-progress :percentage="weight" :stroke-width="8" :color="'#0d9488'" />
          <span class="weight-num">{{ weight }}%</span>
        </div>
      </div>
    </div>

    <!-- 活跃帖子 -->
    <div class="card">
      <h3 class="section-title">活跃帖子 Top5（按浏览量）</h3>
      <el-table :data="stats.topPosts" style="width: 100%">
        <el-table-column prop="id" label="ID" width="70" />
        <el-table-column prop="title" label="标题" min-width="240" show-overflow-tooltip />
        <el-table-column prop="district" label="区域" width="90" />
        <el-table-column label="租金" width="110">
          <template #default="{ row }">¥{{ Number(row.rent).toLocaleString() }}/月</template>
        </el-table-column>
        <el-table-column prop="viewCount" label="浏览量" width="90" sortable />
        <el-table-column prop="favoriteCount" label="收藏数" width="90" sortable />
        <el-table-column label="发帖人" width="110">
          <template #default="{ row }">{{ row.poster?.nickname }}</template>
        </el-table-column>
      </el-table>
    </div>
  </div>
</template>

<script setup>
import { ref, computed, onMounted } from 'vue'
import { getStats } from '@/api/admin'

const DIM_NAMES = { SLEEP: '作息', HYGIENE: '卫生', SMOKING: '吸烟', SOCIAL: '社交', PET: '宠物' }

const loading = ref(false)
const days = 7
const stats = ref({ trend: [], matchWeights: {}, topPosts: [] })

const statCards = computed(() => [
  { label: '帖子总数', value: stats.value.postTotal ?? '—', color: '#0d9488' },
  { label: '待审核帖子', value: stats.value.postPending ?? '—', color: '#f59e0b' },
  { label: '招募中帖子', value: stats.value.postActive ?? '—', color: '#2563eb' },
  { label: '注册用户', value: stats.value.userTotal ?? '—', color: '#7c3aed' },
  { label: '封禁用户', value: stats.value.userBanned ?? '—', color: '#ef4444' },
  { label: '待处理举报', value: stats.value.reportPending ?? '—', color: '#dc2626' },
  { label: '今日新帖', value: stats.value.todayNewPosts ?? '—', color: '#059669' },
  { label: '今日新用户', value: stats.value.todayNewUsers ?? '—', color: '#0891b2' }
])

function barHeight(count) {
  const max = Math.max(1, ...stats.value.trend.map((t) => t.count))
  return Math.max(4, Math.round((count / max) * 120)) + 'px'
}

async function load() {
  loading.value = true
  try {
    const res = await getStats(days)
    stats.value = res.data
  } finally {
    loading.value = false
  }
}

onMounted(load)
</script>

<style scoped>
.stat-grid {
  display: grid;
  grid-template-columns: repeat(4, 1fr);
  gap: 14px;
  margin-bottom: 16px;
}

@media (max-width: 900px) {
  .stat-grid {
    grid-template-columns: repeat(2, 1fr);
  }
}

.stat-card {
  padding: 18px 20px;
}

.stat-value {
  font-size: 28px;
  font-weight: 800;
}

.stat-label {
  margin-top: 4px;
  font-size: 13px;
  color: var(--text-3);
}

.chart-grid {
  display: grid;
  grid-template-columns: 1.4fr 1fr;
  gap: 16px;
  margin-bottom: 16px;
}

@media (max-width: 900px) {
  .chart-grid {
    grid-template-columns: 1fr;
  }
}

.section-title {
  margin: 0 0 16px;
  font-size: 15px;
  font-weight: 700;
}

.bars {
  display: flex;
  align-items: flex-end;
  gap: 10px;
  height: 180px;
}

.bar-col {
  flex: 1;
  display: flex;
  flex-direction: column;
  align-items: center;
  height: 100%;
}

.bar-value {
  font-size: 12px;
  color: var(--text-2);
  font-weight: 600;
  margin-bottom: 4px;
}

.bar-track {
  flex: 1;
  width: 60%;
  display: flex;
  align-items: flex-end;
}

.bar-fill {
  width: 100%;
  background: var(--brand);
  border-radius: 6px 6px 0 0;
  min-height: 4px;
  transition: height 0.3s;
}

.bar-date {
  margin-top: 6px;
  font-size: 11px;
  color: var(--text-3);
}

.weight-desc {
  font-size: 12px;
  margin: -6px 0 14px;
}

.weight-row {
  display: flex;
  align-items: center;
  gap: 12px;
  margin-bottom: 10px;
}

.weight-name {
  width: 40px;
  font-size: 13px;
  font-weight: 600;
}

.weight-row .el-progress {
  flex: 1;
}

.weight-num {
  width: 40px;
  text-align: right;
  font-size: 13px;
  color: var(--text-2);
}
</style>
