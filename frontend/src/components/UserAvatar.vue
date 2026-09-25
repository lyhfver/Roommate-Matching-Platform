<template>
  <div class="avatar" :style="{ width: size + 'px', height: size + 'px', background: bgColor, fontSize: size * 0.42 + 'px' }">
    <img v-if="user?.avatar" :src="user.avatar" :style="{ width: '100%', height: '100%', objectFit: 'cover' }" alt="" />
    <span v-else>{{ (user?.nickname || '客')[0] }}</span>
  </div>
</template>

<script setup>
import { computed } from 'vue'
import { avatarColor } from '@/utils/format'

const props = defineProps({
  user: { type: Object, default: null },
  size: { type: Number, default: 36 }
})

const bgColor = computed(() => avatarColor(props.user?.id))
</script>
