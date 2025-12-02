<template>
  <div class="achievement-management">
    <el-card>
      <template #header>
        <div class="card-header">
          <span class="header-title">成就管理</span>
          <el-button type="primary" @click="handleAdd">
            <el-icon><Plus /></el-icon>
            添加成就
          </el-button>
        </div>
      </template>

      <!-- 搜索栏 -->
      <el-form :inline="true" :model="searchForm" class="search-form">
        <el-form-item label="关键词">
          <el-input
            v-model="searchForm.keyword"
            placeholder="请输入成就名称"
            clearable
            @keyup.enter="handleSearch"
          />
        </el-form-item>
        <el-form-item label="状态">
          <el-select v-model="searchForm.status" placeholder="选择状态" clearable>
            <el-option label="全部" value="" />
            <el-option label="启用中" value="active" />
            <el-option label="已停用" value="inactive" />
          </el-select>
        </el-form-item>
        <el-form-item>
          <el-button type="primary" @click="handleSearch">搜索</el-button>
          <el-button @click="handleReset">重置</el-button>
        </el-form-item>
      </el-form>

      <!-- 表格 -->
      <el-table v-loading="loading" :data="achievementList" style="width: 100%">
        <el-table-column type="index" label="#" width="60" />
        <el-table-column prop="icon" label="图标" width="80">
          <template #default="{ row }">
            <span class="achievement-icon">{{ row.icon }}</span>
          </template>
        </el-table-column>
        <el-table-column prop="name" label="成就名称" width="150" />
        <el-table-column prop="description" label="描述" show-overflow-tooltip />
        <el-table-column prop="unlockCondition" label="解锁条件" show-overflow-tooltip />
        <el-table-column prop="points" label="奖励积分" width="100" />
        <el-table-column prop="sortOrder" label="排序" width="80" />
        <el-table-column prop="status" label="状态" width="100">
          <template #default="{ row }">
            <el-tag :type="row.status === 'active' ? 'success' : 'info'">
              {{ row.status === 'active' ? '启用中' : '已停用' }}
            </el-tag>
          </template>
        </el-table-column>
        <el-table-column label="操作" width="180" fixed="right">
          <template #default="{ row }">
            <el-button type="primary" link @click="handleEdit(row)">编辑</el-button>
            <el-button type="danger" link @click="handleDelete(row)">删除</el-button>
          </template>
        </el-table-column>
      </el-table>

      <!-- 分页 -->
      <el-pagination
        v-model:current-page="pagination.page"
        v-model:page-size="pagination.size"
        :total="pagination.total"
        :page-sizes="[10, 20, 50, 100]"
        layout="total, sizes, prev, pager, next, jumper"
        @size-change="handleSearch"
        @current-change="handleSearch"
        style="margin-top: 20px; justify-content: flex-end"
      />
    </el-card>

    <!-- 编辑对话框 -->
    <el-dialog
      v-model="dialogVisible"
      :title="dialogTitle"
      width="600px"
      @close="handleDialogClose"
    >
      <el-form ref="formRef" :model="formData" :rules="rules" label-width="100px">
        <el-form-item label="成就名称" prop="name">
          <el-input v-model="formData.name" placeholder="请输入成就名称" />
        </el-form-item>
        <el-form-item label="图标" prop="icon">
          <el-input v-model="formData.icon" placeholder="请输入emoji图标，如🏆" maxlength="10" />
        </el-form-item>
        <el-form-item label="描述" prop="description">
          <el-input
            v-model="formData.description"
            type="textarea"
            :rows="3"
            placeholder="请输入成就描述"
          />
        </el-form-item>
        <el-form-item label="解锁条件" prop="unlockCondition">
          <el-input
            v-model="formData.unlockCondition"
            type="textarea"
            :rows="2"
            placeholder="请输入解锁条件"
          />
        </el-form-item>
        <el-form-item label="奖励积分" prop="points">
          <el-input-number v-model="formData.points" :min="0" :max="1000" />
        </el-form-item>
        <el-form-item label="排序" prop="sortOrder">
          <el-input-number v-model="formData.sortOrder" :min="0" />
        </el-form-item>
        <el-form-item label="状态" prop="status">
          <el-radio-group v-model="formData.status">
            <el-radio label="active">启用</el-radio>
            <el-radio label="inactive">停用</el-radio>
          </el-radio-group>
        </el-form-item>
      </el-form>
      <template #footer>
        <el-button @click="dialogVisible = false">取消</el-button>
        <el-button type="primary" @click="handleSubmit">确定</el-button>
      </template>
    </el-dialog>
  </div>
</template>

<script setup>
import { ref, reactive, onMounted } from 'vue';
import { ElMessage, ElMessageBox } from 'element-plus';
import { Plus } from '@element-plus/icons-vue';
import {
  getAchievements,
  createAchievement,
  updateAchievement,
  deleteAchievement
} from '@/api/achievement';

const loading = ref(false);
const achievementList = ref([]);
const dialogVisible = ref(false);
const dialogTitle = ref('');
const formRef = ref(null);

const searchForm = reactive({
  keyword: '',
  status: ''
});

const pagination = reactive({
  page: 1,
  size: 10,
  total: 0
});

const formData = reactive({
  id: null,
  name: '',
  icon: '',
  description: '',
  unlockCondition: '',
  points: 0,
  sortOrder: 0,
  status: 'active'
});

const rules = {
  name: [{ required: true, message: '请输入成就名称', trigger: 'blur' }],
  icon: [{ required: true, message: '请输入图标', trigger: 'blur' }],
  description: [{ required: true, message: '请输入描述', trigger: 'blur' }],
  unlockCondition: [{ required: true, message: '请输入解锁条件', trigger: 'blur' }]
};

const loadAchievements = async () => {
  loading.value = true;
  try {
    const params = {
      page: pagination.page - 1,
      size: pagination.size,
      keyword: searchForm.keyword,
      status: searchForm.status
    };
    
    const res = await getAchievements(params);
    achievementList.value = res.content;
    pagination.total = res.totalElements;
  } catch (error) {
    ElMessage.error('加载失败');
  } finally {
    loading.value = false;
  }
};

const handleSearch = () => {
  pagination.page = 1;
  loadAchievements();
};

const handleReset = () => {
  searchForm.keyword = '';
  searchForm.status = '';
  handleSearch();
};

const handleAdd = () => {
  dialogTitle.value = '添加成就';
  resetForm();
  dialogVisible.value = true;
};

const handleEdit = (row) => {
  dialogTitle.value = '编辑成就';
  Object.assign(formData, row);
  dialogVisible.value = true;
};

const handleDelete = async (row) => {
  try {
    await ElMessageBox.confirm('确定要删除这个成就吗？', '提示', {
      confirmButtonText: '确定',
      cancelButtonText: '取消',
      type: 'warning'
    });
    
    await deleteAchievement(row.id);
    ElMessage.success('删除成功');
    loadAchievements();
  } catch (error) {
    if (error !== 'cancel') {
      ElMessage.error('删除失败');
    }
  }
};

const handleSubmit = async () => {
  if (!formRef.value) return;
  
  await formRef.value.validate(async (valid) => {
    if (valid) {
      try {
        if (formData.id) {
          await updateAchievement(formData.id, formData);
          ElMessage.success('更新成功');
        } else {
          await createAchievement(formData);
          ElMessage.success('创建成功');
        }
        dialogVisible.value = false;
        loadAchievements();
      } catch (error) {
        ElMessage.error('操作失败');
      }
    }
  });
};

const handleDialogClose = () => {
  formRef.value && formRef.value.resetFields();
  resetForm();
};

const resetForm = () => {
  formData.id = null;
  formData.name = '';
  formData.icon = '';
  formData.description = '';
  formData.unlockCondition = '';
  formData.points = 0;
  formData.sortOrder = 0;
  formData.status = 'active';
};

onMounted(() => {
  loadAchievements();
});
</script>

<style scoped lang="scss">
.achievement-management {
  .card-header {
    display: flex;
    justify-content: space-between;
    align-items: center;

    .header-title {
      font-size: 18px;
      font-weight: 600;
    }
  }

  .search-form {
    margin-bottom: 20px;
  }

  .achievement-icon {
    font-size: 24px;
  }
}
</style>
