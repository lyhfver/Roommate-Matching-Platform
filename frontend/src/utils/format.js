import { computed } from 'vue'
import { useUserStore } from '@/stores/user'

/** 常用格式化工具 */

export function formatTime(value) {
  if (!value) return ''
  // 兼容两种后端格式：ISO（2026-08-16T22:36:46）与空格分隔（2026-08-16 22:36:46）
  // 注意：必须先把 T 换成空格再替换斜杠，否则 "2026/08/16T..." 无法被 JS 解析
  const date = new Date(String(value).replace('T', ' ').replace(/-/g, '/'))
  if (isNaN(date.getTime())) return String(value) // 解析失败：原样返回，避免 NaN
  const now = new Date()
  const diff = now - date
  const minute = 60 * 1000
  const hour = 60 * minute
  const day = 24 * hour
  if (diff < minute) return '刚刚'
  if (diff < hour) return `${Math.floor(diff / minute)} 分钟前`
  if (diff < day && date.getDate() === now.getDate()) return `${Math.floor(diff / hour)} 小时前`
  const pad = (n) => String(n).padStart(2, '0')
  if (date.getFullYear() === now.getFullYear()) {
    return `${pad(date.getMonth() + 1)}-${pad(date.getDate())} ${pad(date.getHours())}:${pad(date.getMinutes())}`
  }
  return `${date.getFullYear()}-${pad(date.getMonth() + 1)}-${pad(date.getDate())}`
}

export function formatDate(value) {
  if (!value) return ''
  return value.slice(0, 10)
}

export function genderName(gender) {
  return { 0: '保密', 1: '男', 2: '女' }[gender] || '保密'
}

export function genderReqName(value) {
  return { 0: '不限', 1: '仅限男', 2: '仅限女' }[value] || '不限'
}

/**
 * 完整地区展示：北京市海淀区 / 广东省广州市天河区
 * 直辖市（省=市）自动去重
 */
export function formatRegion(province, city, district) {
  const p = province || ''
  const c = city || ''
  const d = district || ''
  if (!c && !d) return p
  if (p === c) return `${p}${d}`
  return `${p}${c}${d}`
}

/** 根据省市区名称在地区树中查找级联路径（返回 id 数组，找不到返回 []） */
export function findRegionPath(tree, province, city, district) {
  const p = tree.find((n) => n.name === province)
  if (!p) return []
  if (!city) return [p.id]
  const c = p.children?.find((n) => n.name === city)
  if (!c) return [p.id]
  if (!district) return [p.id, c.id]
  const d = c.children?.find((n) => n.name === district)
  return d ? [p.id, c.id, d.id] : [p.id, c.id]
}

export const POST_STATUS = {
  0: { text: '待审核', type: 'warning' },
  1: { text: '招募中', type: 'success' },
  2: { text: '已驳回', type: 'danger' },
  3: { text: '已下架', type: 'info' },
  4: { text: '已过期', type: 'info' }
}

/** 匹配状态映射 */
export const MATCH_STATUS = {
  MATCH: { text: '匹配', type: 'success' },
  PARTIAL: { text: '部分匹配', type: 'warning' },
  MISMATCH: { text: '不匹配', type: 'danger' },
  UNSET: { text: '未设置', type: 'info' }
}

/** 头像首字颜色（稳定映射） */
const AVATAR_COLORS = ['#0d9488', '#2563eb', '#d97706', '#dc2626', '#7c3aed', '#059669', '#db2777', '#0891b2']

export function avatarColor(id) {
  return AVATAR_COLORS[Number(id || 0) % AVATAR_COLORS.length]
}

export function useAvatar() {
  const store = useUserStore()
  const fallbackColor = computed(() => avatarColor(store.userInfo?.id))
  const firstChar = computed(() => (store.userInfo?.nickname || '客')[0])
  return { fallbackColor, firstChar }
}
