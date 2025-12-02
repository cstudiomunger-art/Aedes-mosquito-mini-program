<template>
  <div class="points-config">
    <el-card>
      <template #header>
        <div class="card-header">
          <span>积分配置管理</span>
          <el-button type="primary" @click="handleRefresh">刷新</el-button>
        </div>
      </template>

      <el-alert
        type="info"
        :closable="false"
        style="margin-bottom: 20px;"
      >
        <template #title>
          <div style="font-weight: bold; margin-bottom: 8px;">积分配置说明</div>
        </template>
        <div style="line-height: 1.8;">
          <p>• <strong>上报孳生地奖励积分</strong>：用户上报孳生地时获得的积分</p>
          <p>• <strong>完成清理奖励积分</strong>：用户完成清理并上传照片后获得的积分</p>
          <p>• <strong>SOP任务完成奖励积分</strong>：用户完成SOP任务时获得的积分（统一配置，所有SOP任务使用此值）</p>
          <p style="color: #E6A23C; margin-top: 8px;">⚠️ 修改积分配置后，新的积分值将立即生效，影响后续的所有操作</p>
        </div>
      </el-alert>

      <!-- 积分配置表格 -->
      <el-table
        v-loading="loading"
        :data="configList"
        border
        style="width: 100%"
      >
        <el-table-column prop="configKey" label="配置项" width="220">
          <template #default="scope">
            <el-tag type="info">{{ getConfigKeyLabel(scope.row.configKey) }}</el-tag>
          </template>
        </el-table-column>
        <el-table-column prop="description" label="说明" min-width="200" />
        <el-table-column prop="configValue" label="积分值" width="180">
          <template #default="scope">
            <el-input-number
              v-model="scope.row.configValue"
              :min="0"
              :max="10000"
              :disabled="!scope.row.editing"
              style="width: 100%"
            />
          </template>
        </el-table-column>
        <el-table-column prop="updatedAt" label="更新时间" width="180" />
        <el-table-column label="操作" width="200" fixed="right">
          <template #default="scope">
            <el-button
              v-if="!scope.row.editing"
              type="primary"
              link
              @click="handleEdit(scope.row)"
            >
              编辑
            </el-button>
            <template v-else>
              <el-button
                type="success"
                link
                @click="handleSave(scope.row)"
              >
                保存
              </el-button>
              <el-button
                link
                @click="handleCancel(scope.row)"
              >
                取消
              </el-button>
            </template>
          </template>
        </el-table-column>
      </el-table>
    </el-card>
  </div>
</template>

<script setup>
import { ref, onMounted } from 'vue'
import { getPointsConfigs, updatePointsConfig } from '@/api/pointsConfig'
import { ElMessage } from 'element-plus'

const loading = ref(false)
const configList = ref([])
const originalConfigs = ref([])

const loadConfigs = async () => {
  loading.value = true
  try {
    const data = await getPointsConfigs()
    configList.value = data.map(config => ({
      ...config,
      editing: false,
      originalValue: config.configValue
    }))
    originalConfigs.value = JSON.parse(JSON.stringify(configList.value))
  } catch (error) {
    ElMessage.error('加载积分配置失败')
  } finally {
    loading.value = false
  }
}

const handleRefresh = () => {
  loadConfigs()
}

const handleEdit = (row) => {
  row.editing = true
  row.originalValue = row.configValue
}

const handleCancel = (row) => {
  row.editing = false
  row.configValue = row.originalValue
}

const getConfigKeyLabel = (key) => {
  const labelMap = {
    'report_points_reward': '上报孳生地奖励',
    'cleaning_points_reward': '完成清理奖励',
    'sop_task_points_reward': 'SOP任务奖励'
  }
  return labelMap[key] || key
}

const handleSave = async (row) => {
  if (row.configValue < 0) {
    ElMessage.warning('积分值不能小于0')
    return
  }

  try {
    await updatePointsConfig(row.id, {
      configKey: row.configKey,
      configValue: row.configValue,
      description: row.description
    })
    
    ElMessage.success('更新成功')
    row.editing = false
    row.originalValue = row.configValue
    // 重新加载配置以确保数据同步
    await loadConfigs()
  } catch (error) {
    ElMessage.error(error.message || '更新失败')
    // 恢复原值
    row.configValue = row.originalValue
  }
}

onMounted(() => {
  loadConfigs()
})
</script>

<style scoped>
.points-config {
  padding: 20px;
}

.card-header {
  display: flex;
  justify-content: space-between;
  align-items: center;
}
</style>

