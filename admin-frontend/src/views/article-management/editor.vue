<template>
  <div class="article-editor-container">
    <div class="page-header">
      <h2>{{ isEdit ? '编辑文章' : '新建文章' }}</h2>
      <el-button @click="goBack">返回</el-button>
    </div>

    <el-form 
      ref="formRef" 
      :model="form" 
      :rules="rules" 
      label-width="100px" 
      class="editor-form"
      v-loading="loading"
    >
      <el-form-item label="文章标题" prop="title">
        <el-input v-model="form.title" placeholder="请输入文章标题" />
      </el-form-item>

      <el-form-item label="作者" prop="author">
        <el-input v-model="form.author" placeholder="请输入作者名称" />
      </el-form-item>

      <el-form-item label="分类" prop="category">
        <el-select v-model="form.category" placeholder="请选择分类">
          <el-option label="新闻资讯" value="news" />
          <el-option label="伊蚊科普" value="encyclopedia" />
        </el-select>
      </el-form-item>

      <el-form-item label="封面图片" prop="image">
        <el-input v-model="form.image" placeholder="请输入图片URL (例如: https://picsum.photos/750/500)" />
        <div class="image-preview" v-if="form.image">
          <img :src="form.image" alt="封面预览" />
        </div>
      </el-form-item>

      <el-form-item label="文章标签" prop="tags">
        <el-select
          v-model="form.tags"
          multiple
          filterable
          allow-create
          default-first-option
          placeholder="请选择或输入标签"
        >
          <el-option label="热门" value="热门" />
          <el-option label="活动" value="活动" />
          <el-option label="新闻" value="新闻" />
          <el-option label="科普" value="科普" />
          <el-option label="人物" value="人物" />
        </el-select>
      </el-form-item>

      <el-form-item label="文章内容" prop="content">
        <div class="editor-wrapper">
          <QuillEditor
            v-model:content="form.content"
            theme="snow"
            :options="editorOptions"
            content-type="html"
          />
        </div>
      </el-form-item>

      <el-form-item>
        <el-button type="primary" @click="handleSubmit('published')">发布</el-button>
        <el-button type="info" @click="handleSubmit('draft')">存为草稿</el-button>
        <el-button @click="goBack">取消</el-button>
      </el-form-item>
    </el-form>
  </div>
</template>

<script setup>
import { ref, reactive, onMounted, computed } from 'vue'
import { useRoute, useRouter } from 'vue-router'
import { ElMessage } from 'element-plus'
import { getArticle, createArticle, updateArticle } from '@/api/article'
import { QuillEditor } from '@vueup/vue-quill'
import '@vueup/vue-quill/dist/vue-quill.snow.css'

const route = useRoute()
const router = useRouter()
const formRef = ref(null)
const loading = ref(false)

const isEdit = computed(() => !!route.query.id)

const form = reactive({
  title: '',
  author: '',
  category: 'news',
  image: '',
  content: '',
  tags: [],
  status: 'draft'
})

const rules = {
  title: [{ required: true, message: '请输入文章标题', trigger: 'blur' }],
  author: [{ required: true, message: '请输入作者', trigger: 'blur' }],
  content: [{ required: true, message: '请输入文章内容', trigger: 'blur' }]
}

const editorOptions = {
  modules: {
    toolbar: [
      ['bold', 'italic', 'underline', 'strike'],
      ['blockquote', 'code-block'],
      [{ 'header': 1 }, { 'header': 2 }],
      [{ 'list': 'ordered' }, { 'list': 'bullet' }],
      [{ 'indent': '-1' }, { 'indent': '+1' }],
      [{ 'size': ['small', false, 'large', 'huge'] }],
      [{ 'header': [1, 2, 3, 4, 5, 6, false] }],
      [{ 'color': [] }, { 'background': [] }],
      [{ 'align': [] }],
      ['link', 'image'],
      ['clean']
    ]
  },
  placeholder: '请输入文章内容...'
}

const loadData = async () => {
  if (!isEdit.value) return
  
  loading.value = true
  try {
    const data = await getArticle(route.query.id)
    Object.assign(form, data)
  } catch (error) {
    ElMessage.error('加载文章失败')
    goBack()
  } finally {
    loading.value = false
  }
}

const handleSubmit = async (status) => {
  if (!formRef.value) return
  
  await formRef.value.validate(async (valid) => {
    if (valid) {
      loading.value = true
      try {
        const data = { ...form, status }
        if (isEdit.value) {
          await updateArticle(route.query.id, data)
          ElMessage.success('更新成功')
        } else {
          await createArticle(data)
          ElMessage.success('创建成功')
        }
        goBack()
      } catch (error) {
        ElMessage.error(isEdit.value ? '更新失败' : '创建失败')
      } finally {
        loading.value = false
      }
    }
  })
}

const goBack = () => {
  router.back()
}

onMounted(() => {
  loadData()
})
</script>

<style scoped>
.article-editor-container {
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

.editor-wrapper {
  width: 100%;
}

.image-preview {
  margin-top: 10px;
  width: 300px;
  height: 200px;
  border: 1px solid #dcdfe6;
  border-radius: 4px;
  overflow: hidden;
}

.image-preview img {
  width: 100%;
  height: 100%;
  object-fit: cover;
}

/* Quill Editor 样式调整 */
:deep(.quill-editor) {
  width: 100%;
}

:deep(.ql-toolbar) {
  border-top-left-radius: 4px;
  border-top-right-radius: 4px;
  border: 1px solid #ccc;
}

:deep(.ql-container) {
  min-height: 400px;
  font-size: 14px;
  border-bottom-left-radius: 4px;
  border-bottom-right-radius: 4px;
  border: 1px solid #ccc;
  border-top: none;
}

:deep(.ql-editor) {
  min-height: 400px;
  max-height: 600px;
  overflow-y: auto;
}
</style>
