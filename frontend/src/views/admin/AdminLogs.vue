<template>
  <div class="card" v-loading="loading">
    <el-table :data="logs" style="width: 100%">
      <el-table-column prop="id" label="ID" width="70" />
      <el-table-column prop="adminName" label="操作管理员" width="120" />
      <el-table-column label="操作" width="150">
        <template #default="{ row }">
          <el-tag size="small" effect="light" :type="ACTION_TYPE[row.action] || 'info'">
            {{ ACTION_TEXT[row.action] || row.action }}
          </el-tag>
        </template>
      </el-table-column>
      <el-table-column prop="targetType" label="目标类型" width="90" />
      <el-table-column prop="targetId" label="目标ID" width="90" />
      <el-table-column prop="detail" label="说明" min-width="220" show-overflow-tooltip />
      <el-table-column label="时间" width="160">
        <template #default="{ row }">{{ formatTime(row.createTime) }}</template>
      </el-table-column>
    </el-table>

    <div class="pager">
      <el-pagination background layout="prev, pager, next" :total="total" :page-size="size"
        :current-page="page" @current-change="onPageChange" />
    </div>
  </div>
</template>

<script setup>
import { ref, onMounted } from 'vue'
import { getAdminLogs } from '@/api/admin'
import { formatTime } from '@/utils/format'

const ACTION_TEXT = {
  POST_APPROVE: '审核通过',
  POST_REJECT: '审核驳回',
  POST_OFFLINE: '帖子下架',
  USER_BAN: '封禁用户',
  USER_UNBAN: '解除封禁',
  REPORT_HANDLE: '处理举报',
  REPORT_IGNORE: '忽略举报'
}

const ACTION_TYPE = {
  POST_APPROVE: 'success',
  POST_REJECT: 'danger',
  POST_OFFLINE: 'warning',
  USER_BAN: 'danger',
  USER_UNBAN: 'success',
  REPORT_HANDLE: 'primary',
  REPORT_IGNORE: 'info'
}

const logs = ref([])
const total = ref(0)
const page = ref(1)
const size = 20
const loading = ref(false)

async function load() {
  loading.value = true
  try {
    const res = await getAdminLogs({ page: page.value, size })
    logs.value = res.data.records
    total.value = res.data.total
  } finally {
    loading.value = false
  }
}

function onPageChange(p) {
  page.value = p
  load()
}

onMounted(load)
</script>

<style scoped>
.pager {
  display: flex;
  justify-content: center;
  margin-top: 16px;
}
</style>
