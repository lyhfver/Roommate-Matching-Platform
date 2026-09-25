<template>
  <div class="page-container" v-loading="loading">
    <div class="page-title">{{ isEdit ? '编辑帖子' : '发布合租招募' }}</div>

    <el-alert v-if="!isEdit" type="info" :closable="false" show-icon style="margin-bottom: 16px">
      <template #title>
        发布流程：填写房源信息 → 上传房源照片与<strong>租赁合同/房东授权证明</strong> → 提交后由平台审核，审核通过后公开展示
      </template>
    </el-alert>

    <div class="form-card card">
      <el-form :model="form" :rules="rules" ref="formRef" label-position="top" size="large">
        <!-- 基本信息 -->
        <h3 class="form-section">基本信息</h3>
        <el-form-item label="标题" prop="title">
          <el-input v-model="form.title" placeholder="例如：朝阳十里堡两室一厅找女室友，近6号线" maxlength="60" show-word-limit />
        </el-form-item>
        <div class="form-grid-3">
          <el-form-item label="所在地区（省/市/区）" prop="district">
            <el-cascader ref="regionCascaderRef" v-model="form.regionPath" :options="regionTree"
              :props="regionProps" placeholder="请选择省 / 市 / 区" style="width: 100%" @change="onRegionChange" />
          </el-form-item>
          <el-form-item label="户型" prop="houseType">
            <el-select v-model="form.houseType" placeholder="选择户型" style="width: 100%">
              <el-option v-for="t in houseTypes" :key="t" :label="t" :value="t" />
            </el-select>
          </el-form-item>
        </div>
        <el-form-item label="详细地址" prop="address">
          <el-input v-model="form.address" placeholder="小区名 + 楼栋门牌（如：十里堡北里12号楼3单元502）" maxlength="120" />
        </el-form-item>
        <div class="form-grid-2">
          <el-form-item label="附近地铁" prop="metroLine">
            <el-input v-model="form.metroLine" placeholder="如：6号线 十里堡" maxlength="50" />
          </el-form-item>
          <el-form-item label="入住时间" prop="moveInTime">
            <el-select v-model="form.moveInTime" placeholder="选择入住时间" style="width: 100%" allow-create filterable>
              <el-option label="随时入住" value="随时" />
              <el-option v-for="m in nextMonths" :key="m" :label="m" :value="m" />
            </el-select>
          </el-form-item>
        </div>

        <!-- 价格与要求 -->
        <h3 class="form-section">价格与要求</h3>
        <div class="form-grid-3">
          <el-form-item label="月租金（元）" prop="rent">
            <el-input-number v-model="form.rent" :min="100" :max="200000" :step="100" style="width: 100%" />
          </el-form-item>
          <el-form-item label="押金方式" prop="depositType">
            <el-select v-model="form.depositType" style="width: 100%">
              <el-option v-for="d in depositTypes" :key="d" :label="d" :value="d" />
            </el-select>
          </el-form-item>
          <el-form-item label="性别要求" prop="genderRequirement">
            <el-radio-group v-model="form.genderRequirement">
              <el-radio-button :value="0">不限</el-radio-button>
              <el-radio-button :value="1">仅限男</el-radio-button>
              <el-radio-button :value="2">仅限女</el-radio-button>
            </el-radio-group>
          </el-form-item>
        </div>

        <el-form-item label="帖子有效期" prop="validDays">
          <el-radio-group v-model="form.validDays">
            <el-radio-button :value="7">7 天</el-radio-button>
            <el-radio-button :value="30">30 天</el-radio-button>
            <el-radio-button :value="60">60 天</el-radio-button>
            <el-radio-button :value="90">90 天</el-radio-button>
          </el-radio-group>
          <div class="muted form-tip">到期后帖子自动转为「已过期」</div>
        </el-form-item>

        <!-- 房间描述 -->
        <h3 class="form-section">房间与室友</h3>
        <el-form-item label="出租房间描述" prop="roomDesc">
          <el-input v-model="form.roomDesc" type="textarea" :rows="3" maxlength="200" show-word-limit
            placeholder="房间大小、朝向、家具配置、公共区域情况等" />
        </el-form-item>
        <el-form-item label="室友期望描述">
          <el-input v-model="form.roommateExpectation" type="textarea" :rows="3" maxlength="500" show-word-limit
            placeholder="对室友的期望，如：作息规律、爱干净、接受宠物等" />
        </el-form-item>

        <!-- 生活方式标签提示 -->
        <el-form-item label="我的生活方式标签">
          <div class="tag-preview">
            <template v-if="store.tags.length">
              <span v-for="tag in store.tags" :key="tag.id" class="chip chip--brand">{{ tag.name }}</span>
              <router-link to="/profile" class="tag-edit-link">去调整标签</router-link>
            </template>
            <template v-else>
              <span class="muted">尚未设置生活方式标签</span>
              <router-link to="/profile" class="tag-edit-link">去设置（影响匹配度计算）</router-link>
            </template>
          </div>
        </el-form-item>

        <!-- 图片上传 -->
        <h3 class="form-section">图片上传</h3>
        <el-form-item label="房源照片（至少 1 张，最多 9 张）" prop="roomImages">
          <div class="upload-list">
            <div v-for="(img, i) in form.roomImages" :key="img" class="upload-item">
              <el-image :src="img" fit="cover" />
              <div class="upload-remove" @click="form.roomImages.splice(i, 1)"><el-icon><Close /></el-icon></div>
            </div>
            <el-upload :show-file-list="false" :http-request="(opt) => doUpload(opt, 'room')" accept="image/*"
              :disabled="form.roomImages.length >= 9">
              <div class="upload-trigger"><el-icon><Plus /></el-icon><span>上传照片</span></div>
            </el-upload>
          </div>
        </el-form-item>

        <el-form-item label="租赁合同 / 房东授权证明（至少 1 张，最多 3 张）" prop="contractImages">
          <div class="upload-list">
            <div v-for="(img, i) in form.contractImages" :key="img" class="upload-item">
              <el-image :src="img" fit="cover" />
              <div class="upload-remove" @click="form.contractImages.splice(i, 1)"><el-icon><Close /></el-icon></div>
            </div>
            <el-upload :show-file-list="false" :http-request="(opt) => doUpload(opt, 'contract')" accept="image/*"
              :disabled="form.contractImages.length >= 3">
              <div class="upload-trigger contract-trigger"><el-icon><Plus /></el-icon><span>上传证明</span></div>
            </el-upload>
          </div>
          <div class="muted form-tip">
            <el-icon><InfoFilled /></el-icon> 上传后自动添加「仅供合租验证使用」水印，仅用于平台审核与找房人核验
          </div>
        </el-form-item>

        <div class="form-actions">
          <el-button size="large" @click="$router.back()">取消</el-button>
          <el-button type="primary" size="large" :loading="submitting" @click="submit">
            {{ isEdit ? '保存修改' : '提交审核' }}
          </el-button>
        </div>
      </el-form>
    </div>
  </div>
</template>

<script setup>
import { ref, computed, onMounted } from 'vue'
import { useRoute, useRouter } from 'vue-router'
import { ElMessage } from 'element-plus'
import { createPost, updatePost, getPost } from '@/api/post'
import { getRegionTree } from '@/api/region'
import { uploadImage } from '@/api/upload'
import { findRegionPath } from '@/utils/format'
import { useUserStore } from '@/stores/user'

const route = useRoute()
const router = useRouter()
const store = useUserStore()

const isEdit = computed(() => !!route.params.id)
const formRef = ref()
const loading = ref(false)
const submitting = ref(false)
const uploadings = ref(0)

const houseTypes = ['一室一厅', '两室一厅', '两室两厅', '三室一厅', '三室两厅', '四室一厅', '开间', '复式']
const depositTypes = ['押一付一', '押一付二', '押一付三', '押二付一', '半年付', '年付']
const nextMonths = []
{
  const now = new Date()
  for (let i = 1; i <= 6; i++) {
    const d = new Date(now.getFullYear(), now.getMonth() + i, 1)
    nextMonths.push(`${d.getFullYear()}-${String(d.getMonth() + 1).padStart(2, '0')}`)
  }
}

// 省市区三级联动
const regionTree = ref([])
const regionCascaderRef = ref()
const regionProps = { value: 'id', label: 'name', children: 'children', checkStrictly: false, emitPath: true }

const form = ref({
  title: '',
  regionPath: [],
  province: '',
  city: '',
  district: '',
  address: '',
  metroLine: '',
  houseType: '',
  roomDesc: '',
  rent: 2000,
  depositType: '押一付三',
  genderRequirement: 0,
  roommateExpectation: '',
  moveInTime: '随时',
  validDays: 30,
  roomImages: [],
  contractImages: []
})

const rules = {
  title: [
    { required: true, message: '请输入标题', trigger: 'blur' },
    { min: 5, max: 60, message: '标题长度需为 5-60 个字符', trigger: 'blur' }
  ],
  district: [{ required: true, message: '请选择省 / 市 / 区', trigger: 'change' }],
  address: [{ required: true, message: '请输入详细地址', trigger: 'blur' }],
  houseType: [{ required: true, message: '请选择户型', trigger: 'change' }],
  roomDesc: [{ required: true, message: '请输入房间描述', trigger: 'blur' }],
  rent: [{ required: true, message: '请设置月租金', trigger: 'change' }],
  depositType: [{ required: true, message: '请选择押金方式', trigger: 'change' }],
  validDays: [{ required: true, message: '请选择有效期', trigger: 'change' }],
  roomImages: [{ required: true, type: 'array', min: 1, message: '请至少上传一张房源照片', trigger: 'change' }],
  contractImages: [{ required: true, type: 'array', min: 1, message: '请上传租赁合同或房东授权证明', trigger: 'change' }]
}

/** 级联选择：把选中的省/市/区名称写入表单 */
function onRegionChange() {
  const nodes = regionCascaderRef.value?.getCheckedNodes()
  const labels = nodes?.length ? nodes[0].pathLabels : []
  form.value.province = labels[0] || ''
  form.value.city = labels[1] || ''
  form.value.district = labels[2] || ''
  formRef.value?.validateField('district').catch(() => {})
}

async function doUpload(option, purpose) {
  uploadings.value++
  try {
    const res = await uploadImage(option.file, purpose)
    form.value[purpose === 'room' ? 'roomImages' : 'contractImages'].push(res.data.url)
    ElMessage.success('上传成功')
  } finally {
    uploadings.value--
  }
}

async function loadForEdit() {
  loading.value = true
  try {
    const [postRes, regionRes] = await Promise.all([getPost(route.params.id), getRegionTree()])
    const p = postRes.data
    if (p.isOwner !== true) {
      ElMessage.error('只能编辑自己的帖子')
      router.replace('/')
      return
    }
    regionTree.value = regionRes.data
    const regionPath = findRegionPath(regionTree.value, p.province, p.city, p.district)
    form.value = {
      title: p.title,
      regionPath,
      province: p.province,
      city: p.city,
      district: p.district,
      address: p.address,
      metroLine: p.metroLine || '',
      houseType: p.houseType,
      roomDesc: p.roomDesc,
      rent: Number(p.rent),
      depositType: p.depositType,
      genderRequirement: p.genderRequirement,
      roommateExpectation: p.roommateExpectation || '',
      moveInTime: p.moveInTime,
      validDays: 30,
      roomImages: p.roomImages || [],
      contractImages: p.contractImages || []
    }
    // 由有效期推回天数
    const diff = new Date(p.validUntil) - new Date()
    const days = Math.round(diff / 86400000)
    if ([7, 30, 60, 90].includes(days)) form.value.validDays = days
  } finally {
    loading.value = false
  }
}

async function submit() {
  await formRef.value.validate()
  if (uploadings.value > 0) {
    ElMessage.warning('图片正在上传中，请稍候')
    return
  }
  submitting.value = true
  try {
    if (isEdit.value) {
      await updatePost(route.params.id, form.value)
      ElMessage.success('修改已提交，等待平台重新审核')
    } else {
      await createPost(form.value)
      ElMessage.success('发布成功，等待平台审核')
    }
    router.push('/my-posts')
  } finally {
    submitting.value = false
  }
}

onMounted(async () => {
  store.fetchTags()
  const regionRes = await getRegionTree()
  regionTree.value = regionRes.data
  if (isEdit.value) loadForEdit()
})
</script>

<style scoped>
.form-card {
  max-width: 860px;
}

.form-section {
  font-size: 15px;
  font-weight: 700;
  margin: 8px 0 16px;
  padding-bottom: 8px;
  border-bottom: 1px solid var(--border);
}

.form-grid-2 {
  display: grid;
  grid-template-columns: 1fr 1fr;
  gap: 0 20px;
}

.form-grid-3 {
  display: grid;
  grid-template-columns: 1fr 1fr 1.2fr;
  gap: 0 20px;
}

@media (max-width: 700px) {
  .form-grid-2,
  .form-grid-3 {
    grid-template-columns: 1fr;
  }
}

.form-tip {
  font-size: 12px;
  margin-top: 6px;
  display: flex;
  align-items: center;
  gap: 4px;
}

.tag-preview {
  display: flex;
  align-items: center;
  flex-wrap: wrap;
  gap: 8px;
  padding: 10px 14px;
  background: var(--bg);
  border-radius: 8px;
  width: 100%;
}

.tag-edit-link {
  font-size: 12px;
  margin-left: 4px;
}

.upload-list {
  display: flex;
  flex-wrap: wrap;
  gap: 10px;
  width: 100%;
}

.upload-item {
  position: relative;
  width: 120px;
  height: 90px;
  border-radius: 8px;
  overflow: hidden;
  border: 1px solid var(--border);
}

.upload-item :deep(.el-image) {
  width: 100%;
  height: 100%;
}

.upload-remove {
  position: absolute;
  top: 4px;
  right: 4px;
  width: 20px;
  height: 20px;
  border-radius: 50%;
  background: rgba(17, 24, 39, 0.6);
  color: #fff;
  display: flex;
  align-items: center;
  justify-content: center;
  cursor: pointer;
  font-size: 12px;
}

.upload-trigger {
  width: 120px;
  height: 90px;
  border: 1px dashed #cbd5e1;
  border-radius: 8px;
  display: flex;
  flex-direction: column;
  align-items: center;
  justify-content: center;
  gap: 4px;
  color: var(--text-3);
  cursor: pointer;
  transition: all 0.15s;
  background: #fafcfc;
  font-size: 12px;
}

.upload-trigger:hover {
  border-color: var(--brand);
  color: var(--brand);
}

.contract-trigger {
  border-color: #fcd34d;
  color: #b45309;
}

.contract-trigger:hover {
  border-color: var(--warn);
  color: var(--warn);
}

.form-actions {
  display: flex;
  justify-content: flex-end;
  gap: 12px;
  margin-top: 8px;
}
</style>
