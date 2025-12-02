<template>
  <div class="event-editor-container">
    <div class="page-header">
      <h2>{{ isEdit ? '编辑活动' : '创建活动' }}</h2>
      <el-button @click="goBack">返回</el-button>
    </div>

    <el-form ref="formRef" :model="form" :rules="rules" label-width="120px" class="editor-form">
      <el-form-item label="活动标题" prop="title">
        <el-input v-model="form.title" placeholder="请输入活动标题" />
      </el-form-item>

      <el-form-item label="活动副标题" prop="subtitle">
        <el-input v-model="form.subtitle" placeholder="请输入副标题(可选)" />
      </el-form-item>

      <el-form-item label="活动地点" prop="location">
        <el-input v-model="form.location" placeholder="请输入活动地点" />
      </el-form-item>

      <el-form-item label="封面图片" prop="coverImage">
        <el-input v-model="form.coverImage" placeholder="请输入图片URL" />
        <div class="image-preview" v-if="form.coverImage">
          <img :src="form.coverImage" alt="封面预览" />
        </div>
      </el-form-item>

      <el-form-item label="开始时间" prop="startTime">
        <el-date-picker
          v-model="form.startTime"
          type="datetime"
          placeholder="选择开始时间"
          style="width: 100%"
        />
      </el-form-item>

      <el-form-item label="结束时间" prop="endTime">
        <el-date-picker
          v-model="form.endTime"
          type="datetime"
          placeholder="选择结束时间"
          style="width: 100%"
        />
      </el-form-item>

      <el-form-item label="最大人数" prop="maxParticipants">
        <el-input-number v-model="form.maxParticipants" :min="1" :max="1000" />
      </el-form-item>

      <el-form-item label="活动分类" prop="category">
        <el-input v-model="form.category" placeholder="如：科普课堂、环保教育等" />
      </el-form-item>

      <el-form-item label="活动费用" prop="fee">
        <el-input v-model="form.fee" placeholder="如：免费、50元等" />
      </el-form-item>

      <el-form-item label="活动描述" prop="description">
        <el-input v-model="form.description" type="textarea" :rows="4" placeholder="请输入活动简介" />
      </el-form-item>

      <el-form-item label="活动详情" prop="content">
        <el-input v-model="form.content" type="textarea" :rows="8" placeholder="请输入活动详细内容(支持HTML)" />
      </el-form-item>

      <el-form-item label="报名须知" prop="notes">
        <el-input v-model="form.notes" type="textarea" :rows="4" placeholder="请输入报名须知" />
      </el-form-item>

      <el-form-item label="活动状态" prop="status">
        <el-select v-model="form.status" placeholder="请选择状态">
          <el-option label="招募中" value="recruiting" />
          <el-option label="进行中" value="ongoing" />
          <el-option label="已结束" value="finished" />
          <el-option label="已取消" value="cancelled" />
        </el-select>
      </el-form-item>

      <el-form-item>
        <el-button type="primary" @click="handleSubmit">{{ isEdit ? '更新' : '创建' }}</el-button>
        <el-button @click="goBack">取消</el-button>
      </el-form-item>
    </el-form>
  </div>
</template>

<script setup>
import { ref, reactive, computed, onMounted } from 'vue'
import { useRoute, useRouter } from 'vue-router'
import { ElMessage } from 'element-plus'
import { getEvent, createEvent, updateEvent } from '@/api/event'

const route = useRoute()
const router = useRouter()
const formRef = ref(null)

const isEdit = computed(() => !!route.params.id)

const form = reactive({
  title: '',
  subtitle: '',
  location: '',
  coverImage: '',
  startTime: null,
  endTime: null,
  maxParticipants: 50,
  category: '',
  fee: '免费',
  description: '',
  content: '',
  notes: '',
  status: 'recruiting'
})

const rules = {
  title: [{ required: true, message: '请输入活动标题', trigger: 'blur' }],
  location: [{ required: true, message: '请输入活动地点', trigger: 'blur' }],
  startTime: [{ required: true, message: '请选择开始时间', trigger: 'change' }],
  endTime: [{ required: true, message: '请选择结束时间', trigger: 'change' }]
}

const loadData = async () => {
  if (!isEdit.value) return
  
  try {
    const data = await getEvent(route.params.id)
    Object.assign(form, data)
    form.startTime = new Date(data.startTime)
    form.endTime = new Date(data.endTime)
  } catch (error) {
    ElMessage.error('加载失败')
  }
}

const handleSubmit = async () => {
  await formRef.value.validate()
  
  try {
    const data = { ...form }
    if (isEdit.value) {
      await updateEvent(route.params.id, data)
      ElMessage.success('更新成功')
    } else {
      await createEvent(data)
      ElMessage.success('创建成功')
    }
    router.back()
  } catch (error) {
    ElMessage.error(isEdit.value ? '更新失败' : '创建失败')
  }
}

const goBack = () => {
  router.back()
}

onMounted(() => {
  loadData()
})
</script>

<style scoped>
.event-editor-container {
  background: #fff;
  padding: 20px;
  border-radius: 4px;
}

.page-header {
  display: flex;
  justify-content: space-between;
  align-items: center;
  margin-bottom: 30px;
  border-bottom: 1px solid #eee;
  padding-bottom: 15px;
}

.page-header h2 {
  margin: 0;
  font-size: 18px;
  color: #303133;
}

.editor-form {
  max-width: 800px;
}

.image-preview {
  margin-top: 10px;
  width: 300px;
  height: 200px;
  border: 1px solid #dcdfe6;
  border-radius: 4px;
  overflow: hidden;
}

.image-preview img {
  width: 100%;
  height: 100%;
  object-fit: cover;
}
</style>
