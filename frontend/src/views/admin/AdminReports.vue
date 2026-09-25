<template>
  <div>
    <div class="toolbar">
      <el-select v-model="status" style="width: 140px" @change="load">
        <el-option label="全部状态" value="all" />
        <el-option label="待处理" :value="0" />
        <el-option label="已处理" :value="1" />
        <el-option label="已忽略" :value="2" />
      </el-select>
      <el-select v-model="type" style="width: 140px" @change="load">
        <el-option label="全部类型" value="all" />
        <el-option label="帖子举报" :value="1" />
        <el-option label="用户投诉" :value="2" />
        <el-option label="意见建议" :value="3" />
      </el-select>
    </div>

    <div class="card" v-loading="loading">
      <el-table :data="reports" style="width: 100%">
        <el-table-column prop="id" label="ID" width="70" />
        <el-table-column label="类型" width="100">
          <template #default="{ row }">
            <el-tag :type="{ 1: 'danger', 2: 'warning', 3: 'info' }[row.type]" size="small" effect="light">
              {{ { 1: '帖子举报', 2: '用户投诉', 3: '意见建议' }[row.type] }}
            </el-tag>
          </template>
        </el-table-column>
        <el-table-column prop="targetSummary" label="目标" min-width="160" show-overflow-tooltip />
        <el-table-column prop="reporterNickname" label="举报人" width="100" />
        <el-table-column prop="reason" label="原因" min-width="160" show-overflow-tooltip />
        <el-table-column label="状态" width="90">
          <template #default="{ row }">
            <el-tag :type="{ 0: 'warning', 1: 'success', 2: 'info' }[row.status]" size="small" effect="light">
              {{ { 0: '待处理', 1: '已处理', 2: '已忽略' }[row.status] }}
            </el-tag>
          </template>
        </el-table-column>
        <el-table-column label="提交时间" width="150">
          <template #default="{ row }">{{ formatTime(row.createTime) }}</template>
        </el-table-column>
        <el-table-column label="操作" width="160" fixed="right">
          <template #default="{ row }">
            <template v-if="row.status === 0">
              <el-button size="small" type="primary" @click="handle(row)">处理</el-button>
              <el-button size="small" plain @click="ignore(row)">忽略</el-button>
            </template>
            <el-button v-else size="small" text @click="viewDetail(row)">查看结果</el-button>
          </template>
        </el-table-column>
      </el-table>

      <div class="pager">
        <el-pagination background layout="prev, pager, next" :total="total" :page-size="size"
          :current-page="page" @current-change="onPageChange" />
      </div>
    </div>
  </div>
</template>

<script setup>
import { ref, onMounted } from 'vue'
import { ElMessage, ElMessageBox } from 'element-plus'
import { getAdminReports, handleReport, ignoreReport } from '@/api/admin'
import { formatTime } from '@/utils/format'

const reports = ref([])
const total = ref(0)
const page = ref(1)
const size = 10
const status = ref('all')
const type = ref('all')
const loading = ref(false)

async function load() {
  loading.value = true
  try {
    const res = await getAdminReports({
      page: page.value,
      size,
      status: status.value === 'all' ? undefined : status.value,
      type: type.value === 'all' ? undefined : type.value
    })
    reports.value = res.data.records
    total.value = res.data.total
  } finally {
    loading.value = false
  }
}

function onPageChange(p) {
  page.value = p
  load()
}

async function handle(row) {
  const { value } = await ElMessageBox.prompt(
    `处理「${row.reason}」\n请填写处理结果（如：核实后已下架帖子 / 已封禁用户）：`,
    '处理举报',
    {
      confirmButtonText: '确认处理',
      cancelButtonText: '取消',
      inputType: 'textarea',
      inputValidator: (v) => (v && v.trim() ? true : '处理结果不能为空')
    }
  )
  await handleReport(row.id, value.trim())
  ElMessage.success('已处理')
  load()
}

async function ignore(row) {
  const { value } = await ElMessageBox.prompt('请填写忽略原因：', '忽略举报', {
    confirmButtonText: '确认忽略',
    cancelButtonText: '取消',
    inputType: 'textarea',
    inputValidator: (v) => (v && v.trim() ? true : '忽略原因不能为空')
  })
  await ignoreReport(row.id, value.trim())
  ElMessage.success('已忽略')
  load()
}

function viewDetail(row) {
  ElMessageBox.alert(
    `处理结果：${row.handleResult || '—'}\n处理时间：${formatTime(row.handleTime)}`,
    `举报 #${row.id} 处理详情`,
    { confirmButtonText: '知道了' }
  )
}

onMounted(load)
</script>

<style scoped>
.toolbar {
  display: flex;
  gap: 12px;
  margin-bottom: 16px;
}

.pager {
  display: flex;
  justify-content: center;
  margin-top: 16px;
}
</style>
