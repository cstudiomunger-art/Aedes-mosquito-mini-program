<template>
  <div class="point-management">
    <el-card>
      <template #header>
        <div class="card-header">
          <span>孳生地管理</span>
          <el-button type="primary" @click="handleRefresh">刷新</el-button>
        </div>
      </template>

      <!-- 搜索栏 -->
      <el-form :inline="true" :model="searchForm" class="search-form">
        <el-form-item label="状态">
          <el-select v-model="searchForm.status" placeholder="请选择状态" clearable>
            <el-option label="待处理" value="PENDING" />
            <el-option label="处理中" value="PROCESSING" />
            <el-option label="已完成" value="COMPLETED" />
          </el-select>
        </el-form-item>
        <el-form-item>
          <el-button type="primary" @click="handleSearch">搜索</el-button>
          <el-button @click="handleReset">重置</el-button>
        </el-form-item>
      </el-form>

      <!-- 孳生地表格 -->
      <el-table
        v-loading="loading"
        :data="pointList"
        border
        style="width: 100%"
      >
        <el-table-column prop="id" label="ID" width="80" />
        <el-table-column prop="reporterNickname" label="上报人" width="120" />
        <el-table-column prop="description" label="描述" show-overflow-tooltip />
        <el-table-column prop="status" label="状态" width="120">
          <template #default="scope">
            <el-tag v-if="scope.row.status === 'PENDING'" type="warning">待处理</el-tag>
            <el-tag v-else-if="scope.row.status === 'PROCESSING'" type="info">处理中</el-tag>
            <el-tag v-else-if="scope.row.status === 'COMPLETED'" type="success">已完成</el-tag>
          </template>
        </el-table-column>
        <el-table-column prop="createdAt" label="上报时间" width="180" />
        <el-table-column label="操作" width="250" fixed="right">
          <template #default="scope">
            <el-button type="primary" link @click="handleView(scope.row)">查看详情</el-button>
            <el-button 
              v-if="scope.row.status === 'COMPLETED'"
              type="danger" 
              link 
              @click="handleDeductPoints(scope.row)"
            >
              扣除积分
            </el-button>
          </template>
        </el-table-column>
      </el-table>

      <!-- 分页 -->
      <div class="pagination">
        <el-pagination
          v-model:current-page="pagination.page"
          v-model:page-size="pagination.size"
          :total="pagination.total"
          :page-sizes="[10, 20, 50, 100]"
          layout="total, sizes, prev, pager, next, jumper"
          @size-change="handleSizeChange"
          @current-change="handlePageChange"
        />
      </div>
    </el-card>

    <!-- 详情对话框 -->
    <el-dialog
      v-model="detailDialogVisible"
      title="孳生地详情"
      width="600px"
    >
      <div v-if="currentPoint" class="point-detail">
        <!-- 上报照片 -->
        <div class="photo-section">
          <div class="photo-title">上报照片</div>
          <el-image
            :src="currentPoint.photoUrl"
            fit="cover"
            style="width: 100%; height: 300px; margin-bottom: 20px; border-radius: 8px;"
            :preview-src-list="[currentPoint.photoUrl]"
          />
        </div>

        <!-- 清理后照片 -->
        <div v-if="currentPoint.cleanedPhotoUrl" class="photo-section">
          <div class="photo-title">清理后照片</div>
          <el-image
            :src="currentPoint.cleanedPhotoUrl"
            fit="cover"
            style="width: 100%; height: 300px; margin-bottom: 20px; border-radius: 8px;"
            :preview-src-list="[currentPoint.cleanedPhotoUrl]"
          />
        </div>

        <!-- 工具归还照片 -->
        <div v-if="currentPoint.toolReturnPhotoUrl" class="photo-section">
          <div class="photo-title">工具归还照片</div>
          <el-image
            :src="currentPoint.toolReturnPhotoUrl"
            fit="cover"
            style="width: 100%; height: 300px; margin-bottom: 20px; border-radius: 8px;"
            :preview-src-list="[currentPoint.toolReturnPhotoUrl]"
          />
        </div>

        <el-descriptions :column="2" border>
          <el-descriptions-item label="ID">{{ currentPoint.id }}</el-descriptions-item>
          <el-descriptions-item label="状态">
            <el-tag v-if="currentPoint.status === 'PENDING'" type="warning">待清理</el-tag>
            <el-tag v-else-if="currentPoint.status === 'PROCESSING'" type="info">处理中</el-tag>
            <el-tag v-else-if="currentPoint.status === 'COMPLETED'" type="success">已完成</el-tag>
          </el-descriptions-item>
          <el-descriptions-item label="上报人">{{ currentPoint.reporterNickname }}</el-descriptions-item>
          <el-descriptions-item label="地址">{{ currentPoint.address || '未知地址' }}</el-descriptions-item>
          <el-descriptions-item label="纬度">{{ currentPoint.latitude }}</el-descriptions-item>
          <el-descriptions-item label="经度">{{ currentPoint.longitude }}</el-descriptions-item>
          <el-descriptions-item label="上报时间" :span="2">{{ currentPoint.createdAt }}</el-descriptions-item>
          <el-descriptions-item v-if="currentPoint.cleanedAt" label="清理时间" :span="2">{{ currentPoint.cleanedAt }}</el-descriptions-item>
          <el-descriptions-item label="描述" :span="2">{{ currentPoint.description || '无描述' }}</el-descriptions-item>
        </el-descriptions>
      </div>
    </el-dialog>

    <!-- 扣除积分对话框 -->
    <el-dialog
      v-model="deductDialogVisible"
      title="扣除用户积分"
      width="400px"
    >
      <el-form :model="deductForm">
        <el-form-item label="扣除积分">
          <el-input-number 
            v-model="deductForm.points" 
            :min="1" 
            :max="1000"
            placeholder="请输入扣除的积分"
            style="width: 100%"
          />
        </el-form-item>
        <el-form-item label="扣除原因">
          <el-input 
            v-model="deductForm.reason" 
            type="textarea" 
            :rows="3"
            placeholder="请输入扣除原因（如：照片不符合要求、疑似作弊等）"
          />
        </el-form-item>
      </el-form>
      <template #footer>
        <el-button @click="deductDialogVisible = false">取消</el-button>
        <el-button type="danger" @click="handleDeductConfirm">确定扣除</el-button>
      </template>
    </el-dialog>
  </div>
</template>

<script setup>
import { ref, onMounted } from 'vue'
import { getPointList, getPointDetail } from '@/api/pointManagement'
import { deductPoints } from '@/api/userManagement'
import { ElMessage, ElMessageBox } from 'element-plus'

const loading = ref(false)
const pointList = ref([])
const searchForm = ref({
  status: ''
})
const pagination = ref({
  page: 1,
  size: 10,
  total: 0
})

const detailDialogVisible = ref(false)
const deductDialogVisible = ref(false)
const currentPoint = ref(null)
const deductForm = ref({
  points: 50,
  reason: ''
})

const loadPointList = async () => {
  loading.value = true
  try {
    const response = await getPointList({
      page: pagination.value.page - 1,
      size: pagination.value.size,
      ...searchForm.value
    })
    pointList.value = response.content || []
    pagination.value.total = response.totalElements || 0
  } catch (error) {
    ElMessage.error('加载孳生地列表失败')
  } finally {
    loading.value = false
  }
}

const handleSearch = () => {
  pagination.value.page = 1
  loadPointList()
}

const handleReset = () => {
  searchForm.value = { status: '' }
  handleSearch()
}

const handleRefresh = () => {
  loadPointList()
}

const handleView = async (row) => {
  try {
    const data = await getPointDetail(row.id)
    currentPoint.value = data
    detailDialogVisible.value = true
  } catch (error) {
    ElMessage.error('获取详情失败')
  }
}

const handleDeductPoints = (row) => {
  currentPoint.value = row
  deductForm.value = {
    points: 50,
    reason: ''
  }
  deductDialogVisible.value = true
}

const handleDeductConfirm = async () => {
  if (!deductForm.value.points || deductForm.value.points <= 0) {
    ElMessage.warning('请输入有效的扣除积分')
    return
  }

  try {
    await ElMessageBox.confirm(
      `确定要扣除用户 ${currentPoint.value.reporterNickname} ${deductForm.value.points} 积分吗？`,
      '确认扣除积分',
      {
        confirmButtonText: '确定',
        cancelButtonText: '取消',
        type: 'warning'
      }
    )

    await deductPoints(currentPoint.value.reporterId, {
      points: deductForm.value.points
    })

    ElMessage.success('扣除积分成功')
    deductDialogVisible.value = false
    loadPointList()
  } catch (error) {
    if (error !== 'cancel') {
      ElMessage.error(error.message || '扣除积分失败')
    }
  }
}

const handleSizeChange = () => {
  loadPointList()
}

const handlePageChange = () => {
  loadPointList()
}

onMounted(() => {
  loadPointList()
})
</script>

<style scoped>
.point-management {
  padding: 20px;
}

.card-header {
  display: flex;
  justify-content: space-between;
  align-items: center;
}

.search-form {
  margin-bottom: 20px;
}

.pagination {
  margin-top: 20px;
  display: flex;
  justify-content: flex-end;
}

.point-detail {
  padding: 10px;
}

.photo-section {
  margin-bottom: 30px;

  .photo-title {
    font-size: 16px;
    font-weight: bold;
    color: #333333;
    margin-bottom: 12px;
  }
}
</style>

