<template>
  <div class="product-editor-container">
    <div class="page-header">
      <h2>{{ isEdit ? '编辑商品' : '添加商品' }}</h2>
      <el-button @click="goBack">返回</el-button>
    </div>

    <el-form ref="formRef" :model="form" :rules="rules" label-width="120px" class="editor-form">
      <el-form-item label="商品名称" prop="name">
        <el-input v-model="form.name" placeholder="请输入商品名称" />
      </el-form-item>

      <el-form-item label="商品分类" prop="category">
        <el-select v-model="form.category" placeholder="请选择分类">
          <el-option label="花卉" value="flower" />
          <el-option label="蔬菜" value="vegetable" />
          <el-option label="果树" value="fruit" />
        </el-select>
      </el-form-item>

      <el-form-item label="商品图片" prop="image">
        <el-input v-model="form.image" placeholder="请输入图片URL" />
        <div class="image-preview" v-if="form.image">
          <img :src="form.image" alt="商品图片" />
        </div>
      </el-form-item>

      <el-form-item label="积分价格" prop="pointsCost">
        <el-input-number v-model="form.pointsCost" :min="1" :max="10000" />
      </el-form-item>

      <el-form-item label="库存数量" prop="stock">
        <el-input-number v-model="form.stock" :min="0" :max="9999" />
      </el-form-item>

      <el-form-item label="商品描述" prop="description">
        <el-input v-model="form.description" type="textarea" :rows="6" placeholder="请输入商品描述" />
      </el-form-item>

      <el-form-item label="商品状态" prop="status">
        <el-select v-model="form.status" placeholder="请选择状态">
          <el-option label="可兑换" value="available" />
          <el-option label="已下架" value="unavailable" />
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
import { getProduct, createProduct, updateProduct } from '@/api/product'

const route = useRoute()
const router = useRouter()
const formRef = ref(null)

const isEdit = computed(() => !!route.params.id)

const form = reactive({
  name: '',
  category: '',
  image: '',
  pointsCost: 100,
  stock: 10,
  description: '',
  status: 'available'
})

const rules = {
  name: [{ required: true, message: '请输入商品名称', trigger: 'blur' }],
  category: [{ required: true, message: '请选择商品分类', trigger: 'change' }],
  pointsCost: [{ required: true, message: '请输入积分价格', trigger: 'blur' }]
}

const loadData = async () => {
  if (!isEdit.value) return
  
  try {
    const data = await getProduct(route.params.id)
    Object.assign(form, data)
  } catch (error) {
    ElMessage.error('加载失败')
  }
}

const handleSubmit = async () => {
  await formRef.value.validate()
  
  try {
    if (isEdit.value) {
      await updateProduct(route.params.id, form)
      ElMessage.success('更新成功')
    } else {
      await createProduct(form)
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
.product-editor-container {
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
  height: 300px;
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
