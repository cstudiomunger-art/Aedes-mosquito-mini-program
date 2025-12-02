<template>
  <div class="sop-management">
    <div class="header-actions">
      <el-input
        v-model="queryParams.keyword"
        placeholder="搜索任务标题"
        style="width: 200px"
        clearable
        @clear="handleSearch"
        @keyup.enter="handleSearch"
      />
      <el-select v-model="queryParams.area" placeholder="区域" clearable style="width: 120px; margin-left: 10px">
        <el-option label="厨房" value="厨房" />
        <el-option label="阳台" value="阳台" />
        <el-option label="卧室" value="卧室" />
        <el-option label="卫生间" value="卫生间" />
        <el-option label="客厅" value="客厅" />
        <el-option label="其他" value="其他" />
      </el-select>
      <el-button type="primary" @click="handleSearch" style="margin-left: 10px">搜索</el-button>
      <el-button type="success" @click="handleAdd" style="margin-left: auto">添加任务</el-button>
    </div>

    <el-table :data="taskList" style="width: 100%; margin-top: 20px" v-loading="loading">
      <el-table-column prop="id" label="ID" width="80" />
      <el-table-column prop="area" label="区域" width="100">
        <template #default="{ row }">
          <el-tag>{{ row.area }}</el-tag>
        </template>
      </el-table-column>
      <el-table-column prop="title" label="任务标题" min-width="200" />
      <el-table-column prop="description" label="任务描述" min-width="250" show-overflow-tooltip />
      <el-table-column prop="pointsReward" label="积分奖励" width="100" />
      <el-table-column label="操作" width="200" fixed="right">
        <template #default="{ row }">
          <el-button type="primary" size="small" @click="handleEdit(row)">编辑</el-button>
          <el-button type="danger" size="small" @click="handleDelete(row.id)">删除</el-button>
        </template>
      </el-table-column>
    </el-table>

    <!-- 添加/编辑对话框 -->
    <el-dialog
      :title="dialogTitle"
      v-model="dialogVisible"
      width="600px"
      @close="handleDialogClose"
    >
      <el-form ref="formRef" :model="form" :rules="rules" label-width="100px">
        <el-form-item label="所属区域" prop="area">
          <el-select v-model="form.area" placeholder="请选择区域" style="width: 100%">
            <el-option label="厨房" value="厨房" />
            <el-option label="阳台" value="阳台" />
            <el-option label="卧室" value="卧室" />
            <el-option label="卫生间" value="卫生间" />
            <el-option label="客厅" value="客厅" />
            <el-option label="其他" value="其他" />
          </el-select>
        </el-form-item>

        <el-form-item label="任务标题" prop="title">
          <el-input v-model="form.title" placeholder="请输入任务标题" />
        </el-form-item>

        <el-form-item label="任务描述" prop="description">
          <el-input 
            v-model="form.description" 
            type="textarea" 
            :rows="4" 
            placeholder="请输入详细的任务描述" 
          />
        </el-form-item>

        <el-form-item label="积分奖励" prop="pointsReward">
          <el-input-number 
            v-model="form.pointsReward" 
            :min="0" 
            :max="1000" 
            style="width: 100%" 
          />
          <span style="margin-left: 10px; color: #909399; font-size: 12px">完成任务后奖励的积分</span>
        </el-form-item>
      </el-form>

      <template #footer>
        <el-button @click="dialogVisible = false">取消</el-button>
        <el-button type="primary" @click="handleSubmit" :loading="submitting">确定</el-button>
      </template>
    </el-dialog>
  </div>
</template>

<script setup>
import { ref, reactive, computed, onMounted } from 'vue'
import { ElMessage, ElMessageBox } from 'element-plus'
import { getSopTasks, createSopTask, updateSopTask, deleteSopTask } from '@/api/sopTask'

const loading = ref(false)
const taskList = ref([])
const dialogVisible = ref(false)
const submitting = ref(false)
const formRef = ref(null)
const editingId = ref(null)

const queryParams = ref({
  keyword: '',
  area: ''
})

const form = reactive({
  area: '',
  title: '',
  description: '',
  pointsReward: 5
})

const rules = {
  area: [{ required: true, message: '请选择区域', trigger: 'change' }],
  title: [{ required: true, message: '请输入任务标题', trigger: 'blur' }],
  description: [{ required: true, message: '请输入任务描述', trigger: 'blur' }],
  pointsReward: [{ required: true, message: '请输入积分奖励', trigger: 'blur' }]
}

const dialogTitle = computed(() => editingId.value ? '编辑 SOP 任务' : '添加 SOP 任务')

const loadData = async () => {
  loading.value = true
  try {
    const res = await getSopTasks(queryParams.value)
    taskList.value = res || []
  } catch (error) {
    console.error('加载失败:', error)
    ElMessage.error('加载失败')
  } finally {
    loading.value = false
  }
}

const handleSearch = () => {
  loadData()
}

const handleAdd = () => {
  editingId.value = null
  resetForm()
  dialogVisible.value = true
}

const handleEdit = (row) => {
  editingId.value = row.id
  Object.assign(form, {
    area: row.area,
    title: row.title,
    description: row.description,
    pointsReward: row.pointsReward
  })
  dialogVisible.value = true
}

const handleDelete = (id) => {
  ElMessageBox.confirm('确定要删除此 SOP 任务吗？删除后用户将无法看到此任务。', '提示', {
    confirmButtonText: '确定',
    cancelButtonText: '取消',
    type: 'warning'
  }).then(async () => {
    try {
      await deleteSopTask(id)
      ElMessage.success('删除成功')
      loadData()
    } catch (error) {
      ElMessage.error('删除失败')
    }
  })
}

const handleSubmit = async () => {
  await formRef.value.validate()
  
  submitting.value = true
  try {
    if (editingId.value) {
      await updateSopTask(editingId.value, form)
      ElMessage.success('更新成功')
    } else {
      await createSopTask(form)
      ElMessage.success('创建成功')
    }
    dialogVisible.value = false
    loadData()
  } catch (error) {
    ElMessage.error(editingId.value ? '更新失败' : '创建失败')
  } finally {
    submitting.value = false
  }
}

const handleDialogClose = () => {
  resetForm()
}

const resetForm = () => {
  Object.assign(form, {
    area: '',
    title: '',
    description: '',
    pointsReward: 5
  })
  formRef.value?.clearValidate()
}

onMounted(() => {
  loadData()
})
</script>

<style scoped>
.sop-management {
  padding: 20px;
}

.header-actions {
  display: flex;
  align-items: center;
}
</style>
