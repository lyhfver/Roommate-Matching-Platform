<template>
  <div class="match-panel">
    <div v-if="!match" class="empty">
      {{ isOwner ? '这是你发布的帖子，匹配度仅对找房人展示' : '登录后可见匹配度' }}
    </div>
    <template v-else>
      <div class="total-row">
        <el-progress type="dashboard" :percentage="match.total" :width="110" :stroke-width="10"
          :color="totalColor" :format="() => `${match.total}%`" />
        <div class="total-info">
          <div class="total-title">生活方式匹配度</div>
          <div class="total-desc">基于双方标签的规则引擎计算</div>
          <div v-if="match.genderConflict" class="conflict-tip">
            <el-icon><WarningFilled /></el-icon> 该帖对性别有要求，你可能不符合
          </div>
        </div>
      </div>

      <div class="dims">
        <div v-for="dim in match.dimensions" :key="dim.dimension" class="dim-row">
          <div class="dim-head">
            <span class="dim-name">{{ dim.dimensionName }}</span>
            <span class="dim-status" :class="'dim-status--' + dim.status">
              {{ MATCH_STATUS[dim.status].text }}
            </span>
            <span class="dim-score">{{ dim.status === 'UNSET' ? '—' : dim.score + '%' }}</span>
          </div>
          <el-progress :percentage="dim.status === 'UNSET' ? 0 : dim.score" :stroke-width="6"
            :show-text="false" :color="dimColor(dim.status)" />
          <div class="dim-tags" v-if="dim.status !== 'UNSET'">
            <span class="chip">{{ dim.viewerTag }}（我）</span>
            <span class="muted">×</span>
            <span class="chip">{{ dim.posterTag }}（TA）</span>
          </div>
          <div class="dim-tags" v-else>
            <span class="muted">任一方未设置该维度标签</span>
          </div>
        </div>
      </div>

      <div class="weights-note">
        维度权重：{{ weightText }}
      </div>
    </template>
  </div>
</template>

<script setup>
import { computed } from 'vue'
import { MATCH_STATUS } from '@/utils/format'

const props = defineProps({
  match: { type: Object, default: null },
  /** 是否查看者自己发布的帖子（自己的帖子不计算匹配度） */
  isOwner: { type: Boolean, default: false }
})

const totalColor = computed(() => {
  if (!props.match) return '#0d9488'
  const t = props.match.total
  if (t >= 80) return '#0d9488'
  if (t >= 50) return '#f59e0b'
  return '#ef4444'
})

function dimColor(status) {
  return { MATCH: '#0d9488', PARTIAL: '#f59e0b', MISMATCH: '#ef4444', UNSET: '#d1d5db' }[status]
}

const weightText = computed(() => {
  if (!props.match?.dimensions?.length) return ''
  return props.match.dimensions
    .map((d) => `${d.dimensionName}${d.weight}`)
    .join(' · ')
})
</script>

<style scoped>
.match-panel {
  padding: 16px;
  background: #fafcfc;
  border: 1px solid var(--border);
  border-radius: 12px;
}

.empty {
  text-align: center;
  color: var(--text-3);
  padding: 20px 0;
}

.total-row {
  display: flex;
  align-items: center;
  gap: 18px;
  margin-bottom: 18px;
}

.total-info {
  flex: 1;
}

.total-title {
  font-size: 15px;
  font-weight: 700;
  margin-bottom: 4px;
}

.total-desc {
  font-size: 12px;
  color: var(--text-3);
}

.conflict-tip {
  margin-top: 8px;
  color: #dc2626;
  font-size: 12px;
  display: inline-flex;
  align-items: center;
  gap: 4px;
}

.dims {
  display: flex;
  flex-direction: column;
  gap: 14px;
}

.dim-head {
  display: flex;
  align-items: center;
  gap: 8px;
  margin-bottom: 4px;
  font-size: 13px;
}

.dim-name {
  font-weight: 600;
  width: 34px;
}

.dim-status {
  font-size: 11px;
  padding: 1px 8px;
  border-radius: 999px;
}

.dim-status--MATCH {
  background: var(--brand-light);
  color: var(--brand-dark);
}

.dim-status--PARTIAL {
  background: #fef3c7;
  color: #b45309;
}

.dim-status--MISMATCH {
  background: #fee2e2;
  color: #b91c1c;
}

.dim-status--UNSET {
  background: #f1f3f4;
  color: var(--text-3);
}

.dim-score {
  margin-left: auto;
  font-weight: 600;
  font-size: 13px;
}

.dim-tags {
  display: flex;
  align-items: center;
  gap: 6px;
  margin-top: 6px;
  font-size: 12px;
}

.weights-note {
  margin-top: 16px;
  padding-top: 12px;
  border-top: 1px dashed var(--border);
  font-size: 12px;
  color: var(--text-3);
}
</style>
