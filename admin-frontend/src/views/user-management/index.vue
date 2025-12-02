<template>
  <div class="user-management">
    <el-tabs v-model="activeTab" @tab-change="handleTabChange">
      <el-tab-pane label="用户列表" name="users">
        <el-card>
          <template #header>
            <div class="card-header">
              <span>用户管理</span>
              <el-button type="primary" @click="handleRefresh">刷新</el-button>
            </div>
          </template>

      <!-- 搜索栏 -->
      <el-form :inline="true" :model="searchForm" class="search-form">
        <el-form-item label="用户名">
          <el-input v-model="searchForm.nickname" placeholder="请输入用户名" clearable />
        </el-form-item>
        <el-form-item label="角色">
          <el-select v-model="searchForm.role" placeholder="请选择角色" clearable>
            <el-option label="普通用户" value="USER" />
            <el-option label="清洁员" value="CLEANER" />
            <el-option label="管理员" value="ADMIN" />
          </el-select>
        </el-form-item>
        <el-form-item>
          <el-button type="primary" @click="handleSearch">搜索</el-button>
          <el-button @click="handleReset">重置</el-button>
        </el-form-item>
      </el-form>

      <!-- 用户表格 -->
      <el-table
        v-loading="loading"
        :data="userList"
        border
        style="width: 100%"
      >
        <el-table-column prop="id" label="ID" width="80" />
        <el-table-column prop="nickname" label="用户名" />
        <el-table-column prop="role" label="角色" width="120">
          <template #default="scope">
            <el-tag v-if="scope.row.role === 'USER'" type="info">普通用户</el-tag>
            <el-tag v-else-if="scope.row.role === 'CLEANER'" type="warning">清洁员</el-tag>
            <el-tag v-else-if="scope.row.role === 'ADMIN'" type="danger">管理员</el-tag>
          </template>
        </el-table-column>
        <el-table-column prop="points" label="积分" width="100" />
        <el-table-column prop="level" label="等级" width="100" />
        <el-table-column prop="createdAt" label="注册时间" width="180" />
        <el-table-column label="操作" width="200" fixed="right">
          <template #default="scope">
            <el-button type="primary" link @click="handleView(scope.row)">查看</el-button>
            <el-button type="warning" link @click="handleEdit(scope.row)">编辑</el-button>
            <el-button type="danger" link @click="handleDelete(scope.row)">删除</el-button>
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

    <!-- 查看用户详情对话框 -->
    <el-dialog
      v-model="viewDialogVisible"
      title="用户详情"
      width="600px"
    >
      <el-descriptions :column="2" border v-if="currentUser">
        <el-descriptions-item label="用户ID">{{ currentUser.id }}</el-descriptions-item>
        <el-descriptions-item label="用户名">{{ currentUser.nickname }}</el-descriptions-item>
        <el-descriptions-item label="角色">
          <el-tag v-if="currentUser.role === 'USER'" type="info">普通用户</el-tag>
          <el-tag v-else-if="currentUser.role === 'CLEANER'" type="warning">清洁员</el-tag>
          <el-tag v-else-if="currentUser.role === 'ADMIN'" type="danger">管理员</el-tag>
        </el-descriptions-item>
        <el-descriptions-item label="积分">{{ currentUser.points }}</el-descriptions-item>
        <el-descriptions-item label="等级">{{ currentUser.level }}</el-descriptions-item>
        <el-descriptions-item label="注册时间">{{ currentUser.createdAt }}</el-descriptions-item>
        <el-descriptions-item label="头像" :span="2">
          <el-image
            v-if="currentUser.avatarUrl"
            :src="currentUser.avatarUrl"
            style="width: 100px; height: 100px"
            fit="cover"
          />
          <span v-else>无</span>
        </el-descriptions-item>
      </el-descriptions>
      <template #footer>
        <el-button @click="viewDialogVisible = false">关闭</el-button>
      </template>
    </el-dialog>

    <!-- 编辑用户对话框 -->
    <el-dialog
      v-model="editDialogVisible"
      title="编辑用户"
      width="500px"
    >
      <el-form :model="editForm" label-width="100px">
        <el-form-item label="用户名">
          <el-input v-model="editForm.nickname" />
        </el-form-item>
        <el-form-item label="角色">
          <el-select v-model="editForm.role" style="width: 100%">
            <el-option label="普通用户" value="USER" />
            <el-option label="清洁员" value="CLEANER" />
            <el-option label="管理员" value="ADMIN" />
          </el-select>
        </el-form-item>
        <el-form-item label="积分">
          <el-input-number v-model="editForm.points" :min="0" style="width: 100%" />
        </el-form-item>
        <el-form-item label="等级">
          <el-input-number v-model="editForm.level" :min="1" style="width: 100%" />
        </el-form-item>
      </el-form>
      <template #footer>
        <el-button @click="editDialogVisible = false">取消</el-button>
        <el-button type="primary" @click="handleSaveEdit">保存</el-button>
      </template>
    </el-dialog>
      </el-tab-pane>

      <el-tab-pane label="角色管理" name="roles">
        <el-card>
          <template #header>
            <div class="card-header">
              <span>角色管理</span>
              <el-button type="primary" @click="loadRoles">刷新</el-button>
            </div>
          </template>

          <el-table
            v-loading="roleLoading"
            :data="roleList"
            border
            style="width: 100%"
          >
            <el-table-column prop="code" label="角色代码" width="120" />
            <el-table-column prop="name" label="角色名称" width="120" />
            <el-table-column prop="description" label="描述" />
            <el-table-column prop="userCount" label="用户数量" width="120" align="center">
              <template #default="scope">
                <el-tag type="info">{{ scope.row.userCount }}</el-tag>
              </template>
            </el-table-column>
            <el-table-column label="权限" min-width="300">
              <template #default="scope">
                <el-tag
                  v-for="(permission, index) in scope.row.permissions"
                  :key="index"
                  size="small"
                  style="margin-right: 5px; margin-bottom: 5px;"
                >
                  {{ permission }}
                </el-tag>
              </template>
            </el-table-column>
          </el-table>

          <el-alert
            style="margin-top: 20px;"
            title="角色说明"
            type="info"
            :closable="false"
            show-icon
          >
            <template #default>
              <ul style="margin: 0; padding-left: 20px;">
                <li><strong>普通用户 (USER)</strong>：可以上报孳生地、完成任务、查看积分和成就</li>
                <li><strong>清洁员 (CLEANER)</strong>：可以查看和处理孳生地、完成任务</li>
                <li><strong>管理员 (ADMIN)</strong>：拥有所有权限，可以管理用户、孳生地、积分配置等</li>
              </ul>
            </template>
          </el-alert>
        </el-card>
      </el-tab-pane>
    </el-tabs>
  </div>
</template>

<script setup>
import { ref, onMounted } from 'vue'
import { getUserList, getUserDetail, updateUser, deleteUser } from '@/api/userManagement'
import { getRoles } from '@/api/roleManagement'
import { ElMessage, ElMessageBox } from 'element-plus'

const activeTab = ref('users')
const loading = ref(false)
const roleLoading = ref(false)
const userList = ref([])
const roleList = ref([])
const searchForm = ref({
  nickname: '',
  role: ''
})
const pagination = ref({
  page: 1,
  size: 10,
  total: 0
})

const loadUserList = async () => {
  loading.value = true
  try {
    const response = await getUserList({
      page: pagination.value.page - 1,
      size: pagination.value.size
    })
    userList.value = response.content || []
    pagination.value.total = response.totalElements || 0
  } catch (error) {
    ElMessage.error('加载用户列表失败')
  } finally {
    loading.value = false
  }
}

const handleSearch = () => {
  pagination.value.page = 1
  loadUserList()
}

const handleReset = () => {
  searchForm.value = {
    nickname: '',
    role: ''
  }
  handleSearch()
}

const handleRefresh = () => {
  loadUserList()
}

const viewDialogVisible = ref(false)
const editDialogVisible = ref(false)
const currentUser = ref(null)
const editForm = ref({
  nickname: '',
  role: '',
  points: 0,
  level: 1
})

const handleView = async (row) => {
  try {
    const user = await getUserDetail(row.id)
    currentUser.value = user
    viewDialogVisible.value = true
  } catch (error) {
    ElMessage.error('获取用户详情失败')
  }
}

const handleEdit = async (row) => {
  try {
    const user = await getUserDetail(row.id)
    currentUser.value = user
    editForm.value = {
      nickname: user.nickname || '',
      role: user.role || '',
      points: user.points || 0,
      level: user.level || 1
    }
    editDialogVisible.value = true
  } catch (error) {
    ElMessage.error('获取用户详情失败')
  }
}

const handleSaveEdit = async () => {
  if (!currentUser.value) return
  
  try {
    await updateUser(currentUser.value.id, {
      nickname: editForm.value.nickname,
      role: editForm.value.role,
      points: editForm.value.points,
      level: editForm.value.level
    })
    ElMessage.success('更新成功')
    editDialogVisible.value = false
    loadUserList()
  } catch (error) {
    ElMessage.error(error.message || '更新失败')
  }
}

const handleDelete = async (row) => {
  try {
    await ElMessageBox.confirm(
      `确定要删除用户 "${row.nickname}" 吗？此操作不可恢复！`,
      '警告',
      {
        confirmButtonText: '确定',
        cancelButtonText: '取消',
        type: 'warning'
      }
    )
    await deleteUser(row.id)
    ElMessage.success('删除成功')
    loadUserList()
  } catch (error) {
    if (error !== 'cancel') {
      ElMessage.error(error.message || '删除失败')
    }
  }
}

const handleSizeChange = () => {
  loadUserList()
}

const handlePageChange = () => {
  loadUserList()
}

const handleTabChange = (tabName) => {
  if (tabName === 'roles') {
    loadRoles()
  } else if (tabName === 'users') {
    loadUserList()
  }
}

const loadRoles = async () => {
  roleLoading.value = true
  try {
    const roles = await getRoles()
    roleList.value = roles || []
  } catch (error) {
    ElMessage.error('加载角色列表失败')
  } finally {
    roleLoading.value = false
  }
}

onMounted(() => {
  loadUserList()
  if (activeTab.value === 'roles') {
    loadRoles()
  }
})
</script>

<style scoped>
.user-management {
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
</style>

