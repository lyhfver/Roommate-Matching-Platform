<template>
  <div>
    <div class="toolbar">
      <el-tabs v-model="status" @tab-change="load">
        <el-tab-pane label="全部" :name="'all'" />
        <el-tab-pane label="待审核" :name="'0'" />
        <el-tab-pane label="招募中" :name="'1'" />
        <el-tab-pane label="已驳回" :name="'2'" />
        <el-tab-pane label="已下架" :name="'3'" />
        <el-tab-pane label="已过期" :name="'4'" />
      </el-tabs>
      <el-input v-model="keyword" placeholder="搜索标题 / 地址" style="width: 240px" clearable
        @keyup.enter="load" @clear="load">
        <template #append><el-button @click="load"><el-icon><Search /></el-icon></el-button></template>
      </el-input>
    </div>

    <div class="card" v-loading="loading">
      <el-table :data="posts" style="width: 100%">
        <el-table-column prop="id" label="ID" width="70" />
        <el-table-column prop="title" label="标题" min-width="220" show-overflow-tooltip />
        <el-table-column label="地区" width="130">
          <template #default="{ row }">{{ formatRegion(row.province, row.city, row.district) }}</template>
        </el-table-column>
        <el-table-column label="租金" width="110">
          <template #default="{ row }">¥{{ Number(row.rent).toLocaleString() }}/月</template>
        </el-table-column>
        <el-table-column label="性别要求" width="90">
          <template #default="{ row }">
            {{ { 0: '不限', 1: '仅限男', 2: '仅限女' }[row.genderRequirement] }}
          </template>
        </el-table-column>
        <el-table-column label="发帖人" width="100">
          <template #default="{ row }">{{ row.poster?.nickname }}</template>
        </el-table-column>
        <el-table-column label="状态" width="90">
          <template #default="{ row }">
            <el-tag :type="POST_STATUS[row.status]?.type" effect="light" size="small">
              {{ POST_STATUS[row.status]?.text }}
            </el-tag>
          </template>
        </el-table-column>
        <el-table-column label="发布时间" width="160">
          <template #default="{ row }">{{ formatTime(row.createTime) }}</template>
        </el-table-column>
        <el-table-column label="操作" width="180" fixed="right">
          <template #default="{ row }">
            <el-button size="small" @click="openDetail(row)">详情</el-button>
            <template v-if="row.status === 0">
              <el-button size="small" type="primary" @click="approve(row)">通过</el-button>
              <el-button size="small" type="danger" plain @click="reject(row)">驳回</el-button>
            </template>
            <el-button v-else-if="row.status === 1" size="small" type="warning" plain @click="offline(row)">
              下架
            </el-button>
          </template>
        </el-table-column>
      </el-table>

      <div class="pager">
        <el-pagination background layout="prev, pager, next" :total="total" :page-size="size"
          :current-page="page" @current-change="onPageChange" />
      </div>
    </div>

    <!-- 详情抽屉 -->
    <el-drawer v-model="drawerVisible" :title="detail?.title || '帖子详情'" size="560px">
      <div v-if="detail" v-loading="detailLoading" class="drawer-body">
        <el-descriptions :column="1" border size="small">
          <el-descriptions-item label="状态">
            <el-tag :type="POST_STATUS[detail.status]?.type" effect="light" size="small">
              {{ POST_STATUS[detail.status]?.text }}
            </el-tag>
          </el-descriptions-item>
          <el-descriptions-item label="发帖人">{{ detail.poster?.nickname }}（ID: {{ detail.poster?.id }}）</el-descriptions-item>
          <el-descriptions-item label="地区/地址">{{ formatRegion(detail.province, detail.city, detail.district) }} · {{ detail.address }}</el-descriptions-item>
          <el-descriptions-item label="户型/地铁">{{ detail.houseType }} · {{ detail.metroLine || '—' }}</el-descriptions-item>
          <el-descriptions-item label="租金/押金">¥{{ Number(detail.rent).toLocaleString() }}/月 · {{ detail.depositType }}</el-descriptions-item>
          <el-descriptions-item label="性别要求">
            {{ { 0: '不限', 1: '仅限男', 2: '仅限女' }[detail.genderRequirement] }}
          </el-descriptions-item>
          <el-descriptions-item label="入住/有效期">{{ detail.moveInTime }} / {{ detail.validUntil }}</el-descriptions-item>
          <el-descriptions-item label="房间描述">{{ detail.roomDesc }}</el-descriptions-item>
          <el-descriptions-item label="室友期望">{{ detail.roommateExpectation || '—' }}</el-descriptions-item>
          <el-descriptions-item v-if="detail.rejectReason" label="驳回/下架原因">
            <span style="color: #dc2626">{{ detail.rejectReason }}</span>
          </el-descriptions-item>
        </el-descriptions>

        <h4>发帖人标签</h4>
        <div class="tag-box">
          <span v-for="tag in detail.poster?.tags" :key="tag.id" class="chip chip--brand">{{ tag.name }}</span>
        </div>

        <h4>房源照片</h4>
        <div class="img-grid">
          <el-image v-for="img in detail.roomImages" :key="img" :src="img" fit="cover" :preview-src-list="detail.roomImages"
            preview-teleported style="width: 110px; height: 82px; border-radius: 8px; cursor: zoom-in" />
        </div>

        <h4>合同 / 房东授权证明（审核重点）</h4>
        <div class="img-grid">
          <el-image v-for="img in detail.contractImages" :key="img" :src="img" fit="cover"
            :preview-src-list="detail.contractImages" preview-teleported
            style="width: 110px; height: 150px; border-radius: 8px; cursor: zoom-in" />
        </div>

        <div v-if="detail.status === 0" class="drawer-actions">
          <el-button type="primary" @click="approve(detail)">审核通过</el-button>
          <el-button type="danger" plain @click="reject(detail)">驳回</el-button>
        </div>
        <div v-else-if="detail.status === 1" class="drawer-actions">
          <el-button type="warning" plain @click="offline(detail)">下架</el-button>
        </div>
      </div>
    </el-drawer>
  </div>
</template>

<script setup>
import { ref, onMounted } from 'vue'
import { ElMessage, ElMessageBox } from 'element-plus'
import { getAdminPosts, getAdminPost, approvePost, rejectPost, adminOfflinePost } from '@/api/admin'
import { formatTime, formatRegion, POST_STATUS } from '@/utils/format'

const posts = ref([])
const total = ref(0)
const page = ref(1)
const size = 10
const status = ref('all')
const keyword = ref('')
const loading = ref(false)

const drawerVisible = ref(false)
const detailLoading = ref(false)
const detail = ref(null)

async function load() {
  loading.value = true
  try {
    const res = await getAdminPosts({
      page: page.value,
      size,
      status: status.value === 'all' ? undefined : Number(status.value),
      keyword: keyword.value || undefined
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

async function openDetail(row) {
  drawerVisible.value = true
  detailLoading.value = true
  try {
    const res = await getAdminPost(row.id)
    detail.value = res.data
  } finally {
    detailLoading.value = false
  }
}

async function approve(row) {
  await ElMessageBox.confirm(`确定审核通过「${row.title}」吗？通过后将对找房人公开展示。`, '审核通过', { type: 'info' })
  await approvePost(row.id)
  ElMessage.success('已审核通过')
  drawerVisible.value = false
  load()
}

async function reject(row) {
  const { value } = await ElMessageBox.prompt('请输入驳回原因（将展示给发帖人）', '驳回帖子', {
    confirmButtonText: '确认驳回',
    cancelButtonText: '取消',
    inputType: 'textarea',
    inputValidator: (v) => (v && v.trim() ? true : '驳回原因不能为空')
  })
  await rejectPost(row.id, value.trim())
  ElMessage.success('已驳回')
  drawerVisible.value = false
  load()
}

async function offline(row) {
  const { value } = await ElMessageBox.prompt('请输入下架原因', '下架帖子', {
    confirmButtonText: '确认下架',
    cancelButtonText: '取消',
    inputType: 'textarea',
    inputValidator: (v) => (v && v.trim() ? true : '下架原因不能为空')
  })
  await adminOfflinePost(row.id, value.trim())
  ElMessage.success('已下架')
  drawerVisible.value = false
  load()
}

onMounted(load)
</script>

<style scoped>
.toolbar {
  display: flex;
  align-items: center;
  justify-content: space-between;
  margin-bottom: 4px;
}

.pager {
  display: flex;
  justify-content: center;
  margin-top: 16px;
}

.drawer-body {
  padding: 0 4px;
}

.drawer-body h4 {
  margin: 18px 0 10px;
  font-size: 14px;
}

.tag-box {
  display: flex;
  flex-wrap: wrap;
  gap: 6px;
}

.img-grid {
  display: flex;
  flex-wrap: wrap;
  gap: 8px;
}

.drawer-actions {
  margin-top: 20px;
  display: flex;
  gap: 12px;
}
</style>
