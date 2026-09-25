<template>
  <div class="page-container">
    <div class="page-title user-title">
      <UserAvatar :user="user" :size="34" />
      <span>{{ user?.nickname }} 的帖子</span>
      <span class="muted title-sub">（{{ total }} 条招募中）</span>
    </div>

    <div v-loading="loading" class="grid">
      <PostCard v-for="post in posts" :key="post.id" :post="post" />
    </div>

    <el-empty v-if="!loading && posts.length === 0" description="TA 暂时没有正在招募的帖子">
      <el-button @click="$router.push('/')">去看看其他房源</el-button>
    </el-empty>

    <div v-if="total > size" class="pager">
      <el-pagination background layout="prev, pager, next" :total="total" :page-size="size"
        :current-page="page" @current-change="onPageChange" />
    </div>
  </div>
</template>

<script setup>
import { ref, onMounted } from 'vue'
import { useRoute } from 'vue-router'
import { getUserBrief, getUserPosts } from '@/api/user'
import PostCard from '@/components/PostCard.vue'
import UserAvatar from '@/components/UserAvatar.vue'

const route = useRoute()
const userId = Number(route.params.id)

const user = ref(null)
const posts = ref([])
const total = ref(0)
const page = ref(1)
const size = 9
const loading = ref(false)

async function load() {
  loading.value = true
  try {
    const res = await getUserPosts(userId, { page: page.value, size })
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

onMounted(async () => {
  const [userRes] = await Promise.all([getUserBrief(userId)])
  user.value = userRes.data
  load()
})
</script>

<style scoped>
.user-title {
  display: flex;
  align-items: center;
  gap: 10px;
}

.title-sub {
  font-size: 13px;
  font-weight: 400;
}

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
