<template>
  <div class="product-management">
    <div class="header-actions">
      <el-input
        v-model="queryParams.keyword"
        placeholder="搜索商品名称"
        style="width: 200px"
        clearable
        @clear="handleSearch"
        @keyup.enter="handleSearch"
      />
      <el-select v-model="queryParams.category" placeholder="分类" clearable style="width: 120px; margin-left: 10px">
        <el-option label="花卉" value="flower" />
        <el-option label="蔬菜" value="vegetable" />
        <el-option label="果树" value="fruit" />
      </el-select>
      <el-select v-model="queryParams.status" placeholder="状态" clearable style="width: 120px; margin-left: 10px">
        <el-option label="可兑换" value="available" />
        <el-option label="已下架" value="unavailable" />
      </el-select>
      <el-button type="primary" @click="handleSearch" style="margin-left: 10px">搜索</el-button>
      <el-button type="success" @click="handleAdd" style="margin-left: auto">添加商品</el-button>
    </div>

    <el-table :data="productList" style="width: 100%; margin-top: 20px" v-loading="loading">
      <el-table-column prop="id" label="ID" width="80" />
      <el-table-column prop="name" label="商品名称" min-width="150" />
      <el-table-column prop="category" label="分类" width="100">
        <template #default="{ row }">
          {{ getCategoryText(row.category) }}
        </template>
      </el-table-column>
      <el-table-column prop="pointsCost" label="积分价格" width="100" />
      <el-table-column prop="stock" label="库存" width="100" />
      <el-table-column prop="status" label="状态" width="100">
        <template #default="{ row }">
          <el-tag :type="row.status === 'available' ? 'success' : 'info'">
            {{ row.status === 'available' ? '可兑换' : '已下架' }}
          </el-tag>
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
import { getProducts, deleteProduct } from '@/api/product'

const router = useRouter()
const loading = ref(false)
const productList = ref([])
const total = ref(0)

const queryParams = ref({
  page: 1,
  pageSize: 10,
  keyword: '',
  category: '',
  status: ''
})

const loadData = async () => {
  loading.value = true
  try {
    const res = await getProducts(queryParams.value)
    productList.value = res.content || []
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
  router.push('/product-management/create')
}

const handleEdit = (id) => {
  router.push(`/product-management/edit/${id}`)
}

const handleDelete = (id) => {
  ElMessageBox.confirm('确定要删除此商品吗？', '提示', {
    confirmButtonText: '确定',
    cancelButtonText: '取消',
    type: 'warning'
  }).then(async () => {
    try {
      await deleteProduct(id)
      ElMessage.success('删除成功')
      loadData()
    } catch (error) {
      ElMessage.error('删除失败')
    }
  })
}

const getCategoryText = (category) => {
  const map = {
    flower: '花卉',
    vegetable: '蔬菜',
    fruit: '果树'
  }
  return map[category] || category
}

onMounted(() => {
  loadData()
})
</script>

<style scoped>
.product-management {
  padding: 20px;
}

.header-actions {
  display: flex;
  align-items: center;
}
</style>
