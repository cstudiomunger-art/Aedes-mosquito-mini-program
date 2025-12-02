<template>
  <div class="article-list-container">
    <div class="header-actions">
      <el-input
        v-model="queryParams.keyword"
        placeholder="搜索文章标题"
        style="width: 200px"
        clearable
        @clear="handleSearch"
        @keyup.enter="handleSearch"
      />
      <el-select v-model="queryParams.status" placeholder="状态" clearable style="width: 120px; margin-left: 10px">
        <el-option label="已发布" value="published" />
        <el-option label="草稿" value="draft" />
        <el-option label="已下架" value="offline" />
      </el-select>
      <el-select v-model="queryParams.category" placeholder="分类" clearable style="width: 120px; margin-left: 10px">
        <el-option label="新闻资讯" value="news" />
        <el-option label="伊蚊科普" value="encyclopedia" />
      </el-select>
      <el-button type="primary" @click="handleSearch" style="margin-left: 10px">搜索</el-button>
      <el-button type="success" @click="handleAdd" style="margin-left: auto">新建文章</el-button>
    </div>

    <el-table :data="articleList" v-loading="loading" style="width: 100%; margin-top: 20px">
      <el-table-column prop="id" label="ID" width="80" />
      <el-table-column prop="title" label="标题" min-width="200" show-overflow-tooltip />
      <el-table-column prop="author" label="作者" width="120" />
      <el-table-column prop="status" label="状态" width="100">
        <template #default="{ row }">
          <el-tag :type="getStatusType(row.status)">{{ getStatusText(row.status) }}</el-tag>
        </template>
      </el-table-column>
      <el-table-column prop="readCount" label="阅读量" width="100" />
      <el-table-column prop="createTime" label="创建时间" width="180" />
      <el-table-column label="操作" width="250" fixed="right">
        <template #default="{ row }">
          <el-button link type="primary" @click="handleEdit(row)">编辑</el-button>
          <el-button 
            link 
            :type="row.status === 'published' ? 'warning' : 'success'" 
            @click="handleToggleStatus(row)"
          >
            {{ row.status === 'published' ? '下架' : '发布' }}
          </el-button>
          <el-button link type="danger" @click="handleDelete(row)">删除</el-button>
        </template>
      </el-table-column>
    </el-table>

    <div class="pagination-container">
      <el-pagination
        :current-page="queryParams.page"
        :page-size="queryParams.pageSize"
        :total="total"
        layout="total, prev, pager, next"
        @current-change="handlePageChange"
      />
    </div>
  </div>
</template>

<script setup>
import { ref, onMounted } from 'vue'
import { useRouter } from 'vue-router'
import { ElMessage, ElMessageBox } from 'element-plus'
import { getArticles, deleteArticle, updateArticle } from '@/api/article'

const router = useRouter()
const loading = ref(false)
const articleList = ref([])
const total = ref(0)

const queryParams = ref({
  page: 1,
  pageSize: 10,
  keyword: '',
  status: '',
  category: ''
})

const loadData = async () => {
  loading.value = true
  try {
    const res = await getArticles(queryParams.value)
    // Spring Data Page 对象格式: { content: [], totalElements: 0 }
    articleList.value = res.content || []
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
  router.push('/article-editor')
}

const handleEdit = (row) => {
  router.push(`/article-editor?id=${row.id}`)
}

const handleToggleStatus = async (row) => {
  const newStatus = row.status === 'published' ? 'offline' : 'published'
  const actionText = newStatus === 'published' ? '发布' : '下架'
  
  try {
    await updateArticle(row.id, { status: newStatus })
    ElMessage.success(`${actionText}成功`)
    loadData()
  } catch (error) {
    ElMessage.error(`${actionText}失败`)
  }
}

const handleDelete = (row) => {
  ElMessageBox.confirm('确认删除该文章吗？', '警告', {
    confirmButtonText: '确定',
    cancelButtonText: '取消',
    type: 'warning'
  }).then(async () => {
    try {
      await deleteArticle(row.id)
      ElMessage.success('删除成功')
      loadData()
    } catch (error) {
      ElMessage.error('删除失败')
    }
  })
}

const getStatusType = (status) => {
  const map = {
    published: 'success',
    draft: 'info',
    offline: 'warning'
  }
  return map[status] || 'info'
}

const getStatusText = (status) => {
  const map = {
    published: '已发布',
    draft: '草稿',
    offline: '已下架'
  }
  return map[status] || status
}

onMounted(() => {
  loadData()
})
</script>

<style scoped>
.article-list-container {
  background: #fff;
  padding: 20px;
  border-radius: 4px;
}

.header-actions {
  display: flex;
  align-items: center;
}

.pagination-container {
  margin-top: 20px;
  display: flex;
  justify-content: flex-end;
}
</style>
