<template>
  <div class="volunteer-management">
    <div class="header-actions">
      <el-input
        v-model="queryParams.keyword"
        placeholder="搜索活动标题"
        style="width: 200px"
        clearable
        @clear="handleSearch"
        @keyup.enter="handleSearch"
      />
      <el-select v-model="queryParams.status" placeholder="状态" clearable style="width: 120px; margin-left: 10px">
        <el-option label="招募中" value="recruiting" />
        <el-option label="进行中" value="ongoing" />
        <el-option label="已结束" value="finished" />
        <el-option label="已取消" value="cancelled" />
      </el-select>
      <el-button type="primary" @click="handleSearch" style="margin-left: 10px">搜索</el-button>
      <el-button type="success" @click="handleAdd" style="margin-left: auto">创建志愿活动</el-button>
    </div>

    <el-table :data="activityList" style="width: 100%; margin-top: 20px" v-loading="loading">
      <el-table-column prop="id" label="ID" width="80" />
      <el-table-column prop="title" label="活动标题" min-width="200" />
      <el-table-column prop="location" label="活动地点" width="150" />
      <el-table-column label="活动时间" width="180">
        <template #default="{ row }">
          {{ formatDateTime(row.startTime) }}
        </template>
      </el-table-column>
      <el-table-column label="服务时长" width="100">
        <template #default="{ row }">
          {{ row.serviceHours }}小时
        </template>
      </el-table-column>
      <el-table-column label="参与人数" width="120">
        <template #default="{ row }">
          {{ row.currentParticipants }}/{{ row.maxParticipants }}
        </template>
      </el-table-column>
      <el-table-column prop="status" label="状态" width="100">
        <template #default="{ row }">
          <el-tag :type="getStatusType(row.status)">{{ getStatusText(row.status) }}</el-tag>
        </template>
      </el-table-column>
      <el-table-column label="操作" width="200" fixed="right">
        <template #default="{ row }">
          <el-button type="primary" size="small" @click="handleEdit(row.id)">编辑</el-button>
          <el-button type="danger" size="small" @click="handleDelete(row.id)">删除</el-button>
        </template>
      </el-table-column>
    </el-table>

    <el-pagination
      :current-page="queryParams.page"
      :page-size="queryParams.pageSize"
      :total="total"
      layout="total, prev, pager, next"
      @current-change="handlePageChange"
      style="margin-top: 20px; justify-content: center"
    />
  </div>
</template>

<script setup>
import { ref, onMounted } from 'vue'
import { useRouter } from 'vue-router'
import { ElMessage, ElMessageBox } from 'element-plus'
import { getVolunteerActivities, deleteVolunteerActivity } from '@/api/volunteer'

const router = useRouter()
const loading = ref(false)
const activityList = ref([])
const total = ref(0)

const queryParams = ref({
  page: 1,
  pageSize: 10,
  keyword: '',
  status: ''
})

const loadData = async () => {
  loading.value = true
  try {
    const res = await getVolunteerActivities(queryParams.value)
    activityList.value = res.content || []
    total.value = res.totalElements || 0
  } catch (error) {
    console.error('加载失败:', error)
    ElMessage.error('加载失败')
  } finally {
    loading.value = false
  }
}

const handleSearch = () => {
  queryParams.value.page = 1
  loadData()
}

const handlePageChange = (page) => {
  queryParams.value.page = page
  loadData()
}

const handleAdd = () => {
  router.push('/volunteer-management/create')
}

const handleEdit = (id) => {
  router.push(`/volunteer-management/edit/${id}`)
}

const handleDelete = (id) => {
  ElMessageBox.confirm('确定要删除此志愿活动吗？', '提示', {
    confirmButtonText: '确定',
    cancelButtonText: '取消',
    type: 'warning'
  }).then(async () => {
    try {
      await deleteVolunteerActivity(id)
      ElMessage.success('删除成功')
      loadData()
    } catch (error) {
      ElMessage.error('删除失败')
    }
  })
}

const getStatusType = (status) => {
  const typeMap = {
    recruiting: 'success',
    ongoing: 'primary',
    finished: 'info',
    cancelled: 'danger'
  }
  return typeMap[status] || 'info'
}

const getStatusText = (status) => {
  const textMap = {
    recruiting: '招募中',
    ongoing: '进行中',
    finished: '已结束',
    cancelled: '已取消'
  }
  return textMap[status] || status
}

const formatDateTime = (dateTime) => {
  if (!dateTime) return ''
  return dateTime.replace('T', ' ').substring(0, 16)
}

onMounted(() => {
  loadData()
})
</script>

<style scoped>
.volunteer-management {
  padding: 20px;
}

.header-actions {
  display: flex;
  align-items: center;
}
</style>
