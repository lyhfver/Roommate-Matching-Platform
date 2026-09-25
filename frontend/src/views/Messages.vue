<template>
  <div class="page-container messages-page">
    <div class="page-title">消息</div>

    <div class="messages-layout card">
      <!-- 会话列表 -->
      <div class="conv-list">
        <div v-for="conv in conversations" :key="conv.peer.id" class="conv-item"
          :class="{ active: currentPeerId === conv.peer.id }" @click="openConv(conv.peer.id)">
          <UserAvatar :user="conv.peer" :size="42" />
          <div class="conv-info">
            <div class="conv-name">
              {{ conv.peer.nickname }}
              <span v-if="conv.unreadCount > 0" class="unread">{{ conv.unreadCount }}</span>
            </div>
            <div class="conv-last muted">{{ conv.lastMessage }}</div>
          </div>
          <div class="conv-time muted">{{ formatTime(conv.lastTime) }}</div>
        </div>
        <el-empty v-if="!conversations.length" description="暂无消息，去帖子详情页私信发帖人吧" :image-size="70" />
      </div>

      <!-- 聊天窗 -->
      <div class="chat-panel">
        <template v-if="peer">
          <div class="chat-head">
            <UserAvatar :user="peer" :size="36" />
            <div>
              <div class="chat-name">{{ peer.nickname }}</div>
              <div class="muted" style="font-size: 12px">站内消息 · 双方可自行交换联系方式</div>
            </div>
            <el-button size="small" style="margin-left: auto" @click="$router.push(`/user/${peer.id}/posts`)">
              查看 TA 的帖子
            </el-button>
          </div>

          <div ref="chatBody" class="chat-body" v-loading="loadingMessages">
            <div v-for="msg in messages" :key="msg.id" class="msg-row" :class="{ mine: msg.senderId === store.userInfo?.id }">
              <template v-if="msg.senderId === store.userInfo?.id">
                <div class="bubble">{{ msg.content }}</div>
                <UserAvatar :user="store.userInfo" :size="32" />
              </template>
              <template v-else>
                <UserAvatar :user="peer" :size="32" />
                <div class="bubble">{{ msg.content }}</div>
              </template>
            </div>
            <el-empty v-if="!loadingMessages && !messages.length" description="打个招呼，开启聊天吧" :image-size="60" />
          </div>

          <div class="chat-input">
            <el-input v-model="draft" type="textarea" :rows="2" maxlength="500" placeholder="输入消息内容，Enter 发送"
              @keydown.enter.exact.prevent="send" />
            <el-button type="primary" :loading="sending" @click="send">发送</el-button>
          </div>
        </template>
        <div v-else class="chat-empty">
          <el-icon><ChatDotRound /></el-icon>
          <div class="muted">选择一个会话开始聊天</div>
        </div>
      </div>
    </div>
  </div>
</template>

<script setup>
import { ref, nextTick, onMounted, onUnmounted } from 'vue'
import { useRoute } from 'vue-router'
import { ElMessage } from 'element-plus'
import { getConversations, getConversation, sendMessage } from '@/api/message'
import { getUserBrief } from '@/api/user'
import { useUserStore } from '@/stores/user'
import { formatTime } from '@/utils/format'
import UserAvatar from '@/components/UserAvatar.vue'

const route = useRoute()
const store = useUserStore()

const conversations = ref([])
const messages = ref([])
const peer = ref(null)
const currentPeerId = ref(null)
const draft = ref('')
const loadingMessages = ref(false)
const sending = ref(false)
const chatBody = ref(null)
/** 首次私信：路由指定的对端用户信息缓存（避免轮询时重复请求） */
const pendingPeer = ref(null)

let timer = null

async function loadConversations() {
  const res = await getConversations()
  let list = res.data

  // 首次私信：从帖子详情进入（路由带 peerId）且双方还没有聊天记录时，
  // 拉取对方公开信息，在会话列表顶部构造一个「新会话」占位，保证可以发起对话
  const peerId = Number(route.query.peerId)
  if (peerId && !list.some((c) => c.peer.id === peerId)) {
    if (!pendingPeer.value) {
      try {
        const userRes = await getUserBrief(peerId)
        pendingPeer.value = userRes.data
      } catch {
        pendingPeer.value = null
      }
    }
    if (pendingPeer.value) {
      list = [{ peer: pendingPeer.value, lastMessage: '', lastTime: null, unreadCount: 0 }, ...list]
    }
  }
  conversations.value = list

  // 路由指定会话：打开对应聊天窗（含上述「新会话」占位）
  if (peerId && !currentPeerId.value) {
    const target = conversations.value.find((c) => c.peer.id === peerId)
    if (target) openConv(target.peer.id)
  }
}

async function openConv(peerId) {
  currentPeerId.value = peerId
  const conv = conversations.value.find((c) => c.peer.id === peerId)
  peer.value = conv ? { ...conv.peer } : { id: peerId, nickname: '' }
  await loadMessages()
}

async function loadMessages() {
  loadingMessages.value = true
  try {
    const res = await getConversation(currentPeerId.value, { page: 1, size: 50 })
    messages.value = res.data.records
    // 刷新会话未读数
    const conv = conversations.value.find((c) => c.peer.id === currentPeerId.value)
    if (conv) conv.unreadCount = 0
    scrollBottom()
  } finally {
    loadingMessages.value = false
  }
}

function scrollBottom() {
  nextTick(() => {
    if (chatBody.value) chatBody.value.scrollTop = chatBody.value.scrollHeight
  })
}

async function send() {
  const content = draft.value.trim()
  if (!content) return
  sending.value = true
  try {
    const res = await sendMessage({ receiverId: currentPeerId.value, content })
    messages.value.push(res.data)
    draft.value = ''
    scrollBottom()
    loadConversations()
  } finally {
    sending.value = false
  }
}

onMounted(async () => {
  await loadConversations()
  timer = setInterval(() => {
    loadConversations()
    if (currentPeerId.value) loadMessages()
  }, 8000)
})

onUnmounted(() => clearInterval(timer))
</script>

<style scoped>
.messages-layout {
  display: grid;
  grid-template-columns: 320px 1fr;
  height: calc(100vh - 220px);
  min-height: 480px;
  padding: 0;
  overflow: hidden;
}

@media (max-width: 800px) {
  .messages-layout {
    grid-template-columns: 1fr;
  }
}

.conv-list {
  border-right: 1px solid var(--border);
  overflow-y: auto;
}

.conv-item {
  display: flex;
  align-items: center;
  gap: 10px;
  padding: 12px 14px;
  cursor: pointer;
  transition: background 0.15s;
}

.conv-item:hover {
  background: var(--bg);
}

.conv-item.active {
  background: var(--brand-light);
}

.conv-info {
  flex: 1;
  min-width: 0;
}

.conv-name {
  font-size: 14px;
  font-weight: 600;
  display: flex;
  align-items: center;
  gap: 6px;
}

.unread {
  min-width: 16px;
  height: 16px;
  padding: 0 4px;
  border-radius: 8px;
  background: #ef4444;
  color: #fff;
  font-size: 10px;
  line-height: 16px;
  text-align: center;
}

.conv-last {
  font-size: 12px;
  overflow: hidden;
  text-overflow: ellipsis;
  white-space: nowrap;
  margin-top: 2px;
}

.conv-time {
  font-size: 11px;
  flex-shrink: 0;
}

.chat-panel {
  display: flex;
  flex-direction: column;
  min-width: 0;
}

.chat-head {
  display: flex;
  align-items: center;
  gap: 10px;
  padding: 12px 16px;
  border-bottom: 1px solid var(--border);
}

.chat-name {
  font-size: 15px;
  font-weight: 700;
}

.chat-body {
  flex: 1;
  overflow-y: auto;
  padding: 16px;
  display: flex;
  flex-direction: column;
  gap: 12px;
}

.msg-row {
  display: flex;
  align-items: flex-start;
  gap: 8px;
}

.msg-row.mine {
  flex-direction: row-reverse;
}

.bubble {
  max-width: 65%;
  padding: 9px 14px;
  border-radius: 12px;
  background: #fff;
  border: 1px solid var(--border);
  line-height: 1.6;
  word-break: break-word;
  font-size: 14px;
}

.msg-row.mine .bubble {
  background: var(--brand);
  color: #fff;
  border-color: var(--brand);
}

.chat-empty {
  flex: 1;
  display: flex;
  flex-direction: column;
  align-items: center;
  justify-content: center;
  gap: 10px;
  color: var(--text-3);
  font-size: 40px;
}

.chat-input {
  display: flex;
  gap: 10px;
  padding: 12px 16px;
  border-top: 1px solid var(--border);
  align-items: flex-end;
}

.chat-input .el-button {
  height: 56px;
  flex-shrink: 0;
}
</style>
