<template>
  <div class="tool-point-management">
    <div class="header-actions">
      <el-input
        v-model="queryParams.keyword"
        placeholder="搜索投放点名称"
        style="width: 200px"
        clearable
        @clear="handleSearch"
        @keyup.enter="handleSearch"
      />
      <el-button type="primary" @click="handleSearch" style="margin-left: 10px">搜索</el-button>
      <el-button type="success" @click="handleAdd" style="margin-left: auto">添加投放点</el-button>
    </div>

    <el-table :data="pointList" style="width: 100%; margin-top: 20px" v-loading="loading">
      <el-table-column prop="id" label="ID" width="80" />
      <el-table-column prop="name" label="投放点名称" min-width="150" />
      <el-table-column prop="address" label="地址" min-width="200" />
      <el-table-column prop="contactPhone" label="联系电话" width="120" />
      <el-table-column label="坐标" width="180">
        <template #default="{ row }">
          {{ row.latitude }}, {{ row.longitude }}
        </template>
      </el-table-column>
      <el-table-column prop="description" label="描述" min-width="150" show-overflow-tooltip />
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
        <el-form-item label="投放点名称" prop="name">
          <el-input v-model="form.name" placeholder="请输入投放点名称" />
        </el-form-item>

        <el-form-item label="地址" prop="address">
          <el-input v-model="form.address" type="textarea" :rows="2" placeholder="请输入详细地址" />
        </el-form-item>

        <el-form-item label="纬度" prop="latitude">
          <el-input-number v-model="form.latitude" :precision="7" :step="0.0001" style="width: 100%" />
          <span style="margin-left: 10px; color: #909399; font-size: 12px">可在地图上选点获取</span>
        </el-form-item>

        <el-form-item label="经度" prop="longitude">
          <el-input-number v-model="form.longitude" :precision="7" :step="0.0001" style="width: 100%" />
        </el-form-item>

        <el-form-item label="联系电话" prop="contactPhone">
          <el-input v-model="form.contactPhone" placeholder="请输入联系电话（可选）" />
        </el-form-item>

        <el-form-item label="描述" prop="description">
          <el-input v-model="form.description" type="textarea" :rows="3" placeholder="请输入描述信息（可选）" />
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
import { getToolPointList, createToolPoint, updateToolPoint, deleteToolPoint } from '@/api/toolPoint'

const loading = ref(false)
const pointList = ref([])
const dialogVisible = ref(false)
const submitting = ref(false)
const formRef = ref(null)
const editingId = ref(null)

const queryParams = ref({
  keyword: ''
})

const form = reactive({
  name: '',
  address: '',
  latitude: null,
  longitude: null,
  contactPhone: '',
  description: ''
})

const rules = {
  name: [{ required: true, message: '请输入投放点名称', trigger: 'blur' }],
  address: [{ required: true, message: '请输入地址', trigger: 'blur' }],
  latitude: [{ required: true, message: '请输入纬度', trigger: 'blur' }],
  longitude: [{ required: true, message: '请输入经度', trigger: 'blur' }]
}

const dialogTitle = computed(() => editingId.value ? '编辑工具投放点' : '添加工具投放点')

const loadData = async () => {
  loading.value = true
  try {
    const res = await getToolPointList(queryParams.value)
    pointList.value = res || []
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
    name: row.name,
    address: row.address,
    latitude: parseFloat(row.latitude),
    longitude: parseFloat(row.longitude),
    contactPhone: row.contactPhone || '',
    description: row.description || ''
  })
  dialogVisible.value = true
}

const handleDelete = (id) => {
  ElMessageBox.confirm('确定要删除此工具投放点吗？', '提示', {
    confirmButtonText: '确定',
    cancelButtonText: '取消',
    type: 'warning'
  }).then(async () => {
    try {
      await deleteToolPoint(id)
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
      await updateToolPoint(editingId.value, form)
      ElMessage.success('更新成功')
    } else {
      await createToolPoint(form)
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
    name: '',
    address: '',
    latitude: null,
    longitude: null,
    contactPhone: '',
    description: ''
  })
  formRef.value?.clearValidate()
}

onMounted(() => {
  loadData()
})
</script>

<style scoped>
.tool-point-management {
  padding: 20px;
}

.header-actions {
  display: flex;
  align-items: center;
}
</style>
