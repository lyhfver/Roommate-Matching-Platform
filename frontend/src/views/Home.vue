<template>
  <div class="page-container">
    <!-- 筛选区 -->
    <div class="filter card">
      <div class="filter-row">
        <span class="filter-label">价格</span>
        <div class="filter-body">
          <el-select v-model="filters.priceRange" placeholder="不限" class="fill" @change="search">
            <el-option label="不限" value="" />
            <el-option label="1500 元以下" value="0-1500" />
            <el-option label="1500 - 2500 元" value="1500-2500" />
            <el-option label="2500 - 3500 元" value="2500-3500" />
            <el-option label="3500 元以上" value="3500-999999" />
          </el-select>
        </div>

        <span class="filter-label">地区</span>
        <div class="filter-body">
          <el-cascader ref="regionCascaderRef" v-model="regionPath" :options="regionTree" :props="regionProps"
            placeholder="省 / 市 / 区" clearable class="fill" @change="onRegionChange" @clear="onRegionClear" />
        </div>

        <span class="filter-label">性别要求</span>
        <div class="filter-body">
          <el-select v-model="filters.genderReq" class="fill" @change="search">
            <el-option label="不限" :value="0" />
            <el-option label="仅限男" :value="1" />
            <el-option label="仅限女" :value="2" />
          </el-select>
        </div>

        <span class="filter-label">入住时间</span>
        <div class="filter-body">
          <el-select v-model="filters.moveInTime" placeholder="不限" class="fill" clearable @change="search">
            <el-option label="随时" value="随时" />
            <el-option v-for="m in nextMonths" :key="m" :label="m" :value="m" />
          </el-select>
        </div>
      </div>

      <div class="filter-row">
        <span class="filter-label">关键词</span>
        <div class="filter-body">
          <el-input v-model="filters.keyword" placeholder="搜索标题 / 区域 / 地址" style="width: 260px"
            clearable @keyup.enter="search" @clear="search">
            <template #append>
              <el-button @click="search"><el-icon><Search /></el-icon></el-button>
            </template>
          </el-input>
        </div>

        <span class="filter-label">排序</span>
        <div class="filter-body">
          <el-radio-group v-model="filters.sort" @change="search">
            <el-radio-button value="time">最新发布</el-radio-button>
            <el-radio-button value="match" :disabled="!store.isLogin">按匹配度</el-radio-button>
          </el-radio-group>
          <span v-if="!store.isLogin" class="muted sort-tip">登录后可按匹配度排序</span>
        </div>
      </div>

      <!-- 生活方式标签：点击筛选（多标签 AND 组合） -->
      <div v-for="group in tagGroups" :key="group.dimension" class="filter-row tag-row">
        <span class="filter-label">{{ group.dimensionName }}</span>
        <div class="filter-body">
          <span v-for="tag in group.tags" :key="tag.id" class="chip chip--clickable"
            :class="{ 'chip--active': selectedTagIds.includes(tag.id) }"
            @click="toggleTag(tag.id)">
            {{ tag.name }}
          </span>
          <span v-if="selectedTagIds.length" class="clear-tags" @click="clearTags">清除</span>
        </div>
      </div>
    </div>

    <!-- 结果统计 -->
    <div class="result-bar">
      <span>共 <b>{{ total }}</b> 条招募信息</span>
      <span v-if="selectedTagIds.length" class="muted">
        已选 {{ selectedTagIds.length }} 个标签（同时满足）
      </span>
    </div>

    <!-- 帖子列表 -->
    <div v-loading="loading" class="post-grid">
      <PostCard v-for="post in posts" :key="post.id" :post="post" />
    </div>

    <el-empty v-if="!loading && posts.length === 0" description="没有符合条件的招募信息，试试放宽筛选条件" />

    <div v-if="total > size" class="pager">
      <el-pagination background layout="prev, pager, next" :total="total" :page-size="size"
        :current-page="page" @current-change="onPageChange" />
    </div>
  </div>
</template>

<script setup>
import { ref, onMounted } from 'vue'
import { getPosts, getTagGroups } from '@/api/post'
import { getRegionTree } from '@/api/region'
import { useUserStore } from '@/stores/user'
import PostCard from '@/components/PostCard.vue'

const store = useUserStore()

const loading = ref(false)
const posts = ref([])
const total = ref(0)
const page = ref(1)
const size = 9
const tagGroups = ref([])
const selectedTagIds = ref([])

// 地区三级联动筛选
const regionTree = ref([])
const regionPath = ref([])
const regionCascaderRef = ref()
const regionProps = { value: 'id', label: 'name', children: 'children', checkStrictly: true, emitPath: true }

const nextMonths = []
{
  const now = new Date()
  for (let i = 1; i <= 6; i++) {
    const d = new Date(now.getFullYear(), now.getMonth() + i, 1)
    nextMonths.push(`${d.getFullYear()}-${String(d.getMonth() + 1).padStart(2, '0')}`)
  }
}

const filters = ref({
  priceRange: '',
  province: '',
  city: '',
  district: '',
  genderReq: 0,
  moveInTime: '',
  keyword: '',
  sort: 'time'
})

/** 级联选择变化：取选中的省/市/区名称 */
function onRegionChange() {
  const nodes = regionCascaderRef.value?.getCheckedNodes()
  const labels = nodes?.length ? nodes[0].pathLabels : []
  filters.value.province = labels[0] || ''
  filters.value.city = labels[1] || ''
  filters.value.district = labels[2] || ''
  page.value = 1
  search()
}

function onRegionClear() {
  filters.value.province = ''
  filters.value.city = ''
  filters.value.district = ''
  page.value = 1
  search()
}

function toggleTag(tagId) {
  const idx = selectedTagIds.value.indexOf(tagId)
  if (idx >= 0) selectedTagIds.value.splice(idx, 1)
  else selectedTagIds.value.push(tagId)
  page.value = 1
  search()
}

function clearTags() {
  selectedTagIds.value = []
  page.value = 1
  search()
}

function onPageChange(p) {
  page.value = p
  search()
}

async function search() {
  loading.value = true
  try {
    const [minRent, maxRent] = (filters.value.priceRange || '').split('-').map(Number)
    const res = await getPosts({
      page: page.value,
      size,
      keyword: filters.value.keyword || undefined,
      minRent: minRent || undefined,
      maxRent: maxRent || undefined,
      province: filters.value.province || undefined,
      city: filters.value.city || undefined,
      district: filters.value.district || undefined,
      genderReq: filters.value.genderReq === 0 ? undefined : filters.value.genderReq,
      moveInTime: filters.value.moveInTime || undefined,
      tagIds: selectedTagIds.value.length ? selectedTagIds.value.join(',') : undefined,
      sort: filters.value.sort
    })
    posts.value = res.data.records
    total.value = res.data.total
  } finally {
    loading.value = false
  }
}

onMounted(async () => {
  const [tagsRes, regionRes] = await Promise.all([getTagGroups(), getRegionTree()])
  tagGroups.value = tagsRes.data
  regionTree.value = regionRes.data
  search()
})
</script>

<style scoped>
.filter {
  padding: 16px 20px 8px;
  margin-bottom: 16px;
}

.filter-row {
  display: flex;
  align-items: flex-start;
  /* 内容超宽时换行而非溢出（第一行筛选项较多，窄窗口下避免挤出卡片边框） */
  flex-wrap: wrap;
  gap: 12px;
  margin-bottom: 12px;
}

.filter-label {
  width: 60px;
  flex-shrink: 0;
  color: var(--text-2);
  font-size: 13px;
  line-height: 32px;
  font-weight: 500;
}

.filter-body {
  display: flex;
  align-items: center;
  flex-wrap: wrap;
  gap: 8px;
  flex: 1;
  /* 允许收缩，配合 .fill 控件宽度 100%，保证四组始终均分在同一行 */
  min-width: 0;
}

/* 第一行筛选项：占满所在列，四列均分容器宽度，任何窗口大小都保持同一行 */
.filter-body .fill {
  width: 100%;
}

.tag-row {
  align-items: flex-start;
}

.tag-row .filter-label {
  line-height: 24px;
}

.clear-tags {
  font-size: 12px;
  color: var(--brand);
  cursor: pointer;
  margin-left: 4px;
}

.sort-tip {
  font-size: 12px;
  margin-left: 8px;
}

.result-bar {
  display: flex;
  align-items: center;
  gap: 12px;
  font-size: 13px;
  color: var(--text-2);
  margin-bottom: 12px;
}

.result-bar b {
  color: var(--brand-dark);
}

.post-grid {
  display: grid;
  grid-template-columns: repeat(3, 1fr);
  gap: 16px;
  min-height: 200px;
}

@media (max-width: 900px) {
  .post-grid {
    grid-template-columns: repeat(2, 1fr);
  }
}

@media (max-width: 600px) {
  .post-grid {
    grid-template-columns: 1fr;
  }
}

.pager {
  display: flex;
  justify-content: center;
  margin-top: 24px;
}
</style>
