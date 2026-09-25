<template>
  <div class="page-container">
    <div class="page-title">我的收藏</div>
    <div v-loading="loading">
      <div class="grid">
        <PostCard v-for="post in posts" :key="post.id" :post="post" />
      </div>
      <el-empty v-if="!loading && posts.length === 0" description="还没有收藏，去首页看看感兴趣的房源吧">
        <el-button type="primary" @click="$router.push('/')">去找室友</el-button>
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
import { getFavorites } from '@/api/collect'
import PostCard from '@/components/PostCard.vue'

const posts = ref([])
const total = ref(0)
const page = ref(1)
const size = 9
const loading = ref(false)

async function load() {
  loading.value = true
  try {
    const res = await getFavorites({ page: page.value, size })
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

onMounted(load)
</script>

<style scoped>
.grid {
  display: grid;
  grid-template-columns: repeat(3, 1fr);
  gap: 16px;
  min-height: 200px;
}

@media (max-width: 900px) {
  .grid {
    grid-template-columns: repeat(2, 1fr);
  }
}

@media (max-width: 600px) {
  .grid {
    grid-template-columns: 1fr;
  }
}

.pager {
  display: flex;
  justify-content: center;
  margin-top: 24px;
}
</style>
