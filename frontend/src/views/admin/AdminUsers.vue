<template>
  <div>
    <div class="toolbar">
      <el-input v-model="keyword" placeholder="搜索手机号 / 昵称" style="width: 240px" clearable
        @keyup.enter="load" @clear="load">
        <template #append><el-button @click="load"><el-icon><Search /></el-icon></el-button></template>
      </el-input>
      <el-select v-model="status" style="width: 130px" @change="load">
        <el-option label="全部状态" value="all" />
        <el-option label="正常" :value="1" />
        <el-option label="已封禁" :value="0" />
      </el-select>
    </div>

    <div class="card" v-loading="loading">
      <el-table :data="users" style="width: 100%">
        <el-table-column prop="id" label="ID" width="70" />
        <el-table-column prop="phone" label="手机号" width="130" />
        <el-table-column prop="nickname" label="昵称" width="120" />
        <el-table-column label="性别" width="70">
          <template #default="{ row }">{{ { 0: '保密', 1: '男', 2: '女' }[row.gender] }}</template>
        </el-table-column>
        <el-table-column label="实名认证" width="90">
          <template #default="{ row }">
            <el-tag v-if="row.realNameVerified === 1" type="success" size="small" effect="light">已认证</el-tag>
            <el-tag v-else type="info" size="small" effect="light">未认证</el-tag>
          </template>
        </el-table-column>
        <el-table-column label="状态" width="80">
          <template #default="{ row }">
            <el-tag :type="row.status === 1 ? 'success' : 'danger'" size="small" effect="light">
              {{ row.status === 1 ? '正常' : '封禁' }}
            </el-tag>
          </template>
        </el-table-column>
        <el-table-column label="注册时间" width="160">
          <template #default="{ row }">{{ formatTime(row.createTime) }}</template>
        </el-table-column>
        <el-table-column label="操作" width="140" fixed="right">
          <template #default="{ row }">
            <el-button v-if="row.status === 1" size="small" type="danger" plain @click="ban(row)">封禁</el-button>
            <el-button v-else size="small" type="success" plain @click="unban(row)">解封</el-button>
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
import { getAdminUsers, banUser, unbanUser } from '@/api/admin'
import { formatTime } from '@/utils/format'

const users = ref([])
const total = ref(0)
const page = ref(1)
const size = 10
const keyword = ref('')
const status = ref('all')
const loading = ref(false)

async function load() {
  loading.value = true
  try {
    const res = await getAdminUsers({
      page: page.value,
      size,
      keyword: keyword.value || undefined,
      status: status.value === 'all' ? undefined : status.value
    })
    users.value = res.data.records
    total.value = res.data.total
  } finally {
    loading.value = false
  }
}

function onPageChange(p) {
  page.value = p
  load()
}

async function ban(row) {
  const { value } = await ElMessageBox.prompt(
    `确定封禁用户「${row.nickname}」吗？封禁后其账号无法登录，招募中帖子将同步下架。\n请输入封禁原因：`,
    '封禁用户',
    {
      confirmButtonText: '确认封禁',
      cancelButtonText: '取消',
      inputType: 'textarea',
      inputValidator: (v) => (v && v.trim() ? true : '封禁原因不能为空')
    }
  )
  await banUser(row.id, value.trim())
  ElMessage.success('已封禁')
  load()
}

async function unban(row) {
  await ElMessageBox.confirm(`确定解除「${row.nickname}」的封禁吗？`, '解除封禁', { type: 'info' })
  await unbanUser(row.id)
  ElMessage.success('已解除封禁')
  load()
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
