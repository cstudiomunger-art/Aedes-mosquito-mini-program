<template>
  <view class="container" :class="{ 'page-loaded': pageLoaded }">
    <!-- 8.2 使用带插图的PageHeader -->
    <PageHeader 
      title="家庭防线" 
      subtitle="每日任务，守护家园"
      illustration="🏠"
      :class="{ 'fade-in': pageLoaded }"
    />

    <!-- 9.3 使用骨架屏组件 -->
    <Skeleton v-if="loading" :count="3" :show-image="false" />

    <!-- 10.2 使用ErrorState组件 -->
    <ErrorState 
      v-else-if="error"
      icon="📦"
      title="加载失败"
      :message="errorMessage"
      @retry="loadTasks"
    />

    <!-- 8.2 添加空状态 -->
    <EmptyState 
      v-else-if="tasks.length === 0"
      illustration="📋"
      title="暂无任务"
      description="当前没有可执行的家庭防线任务"
    />

    <view v-else class="task-list">
      <SopTaskCard
        v-for="(task, index) in tasks"
        :key="task.id"
        :task="task"
        :class="{ 'fade-in-up': pageLoaded }"
        :style="{ 'animation-delay': `${0.2 + index * 0.1}s` }"
        @check-in="handleCheckIn"
        @ar-photo="handleArPhoto"
      />
    </view>
  </view>
</template>

<script>
import { getAllSopTasks, executeSopTask } from '@/api/household'
import { useUserStore } from '@/store/user.js'
import SopTaskCard from '@/components/SopTaskCard/SopTaskCard.vue'
import { PageHeader, EmptyState, ErrorState, Loading, Skeleton } from '@/components/UI'

export default {
  components: {
    SopTaskCard,
    PageHeader,
    EmptyState,
    ErrorState,
    Loading,
    Skeleton
  },
  data() {
    return {
      pageLoaded: false,
      loading: false,
      error: false,
      errorMessage: '',
      tasks: []
    }
  },
  onReady() {
    setTimeout(() => {
      this.pageLoaded = true
    }, 100)
  },
  onLoad() {
    this.loadTasks()
  },
  onPullDownRefresh() {
    this.loadTasks()
    setTimeout(() => {
      uni.stopPullDownRefresh()
    }, 1000)
  },
  methods: {
    async loadTasks() {
      this.loading = true
      this.error = false
      try {
        const data = await getAllSopTasks()
        this.tasks = data || []
      } catch (error) {
        console.error('加载任务失败:', error)
        this.error = true
        this.errorMessage = error.message || '数据加载失败，请重试'
      } finally {
        this.loading = false
      }
    },
    async handleCheckIn(task) {
      const userStore = useUserStore()
      
      // 检查登录状态
      if (!userStore.isLoggedIn) {
        uni.showModal({
          title: '提示',
          content: '请先登录后再执行任务',
          showCancel: false
        })
        return
      }
      
      try {
        const result = await executeSopTask({
          sopTaskId: task.id,
          action: 'CHECK_IN'
        })
        
        uni.showToast({
          title: `签到成功，获得${result.pointsEarned}积分！`,
          icon: 'success'
        })
        
        userStore.addPoints(result.pointsEarned)
        this.loadTasks()
      } catch (error) {
        console.error('签到失败:', error)
        // 如果是 403 错误，提示用户登录
        if (error.message && error.message.includes('403')) {
          uni.showModal({
            title: '提示',
            content: '请先登录后再执行任务',
            showCancel: false
          })
        } else {
          uni.showToast({
            title: '签到失败，请重试',
            icon: 'none'
          })
        }
      }
    },
    handleArPhoto(task) {
      const userStore = useUserStore()
      
      // 检查登录状态
      if (!userStore.isLoggedIn) {
        uni.showModal({
          title: '提示',
          content: '请先登录后再执行任务',
          showCancel: false
        })
        return
      }
      
      uni.chooseImage({
        count: 1,
        success: async (res) => {
          const tempFilePath = res.tempFilePaths[0]
          const photoUrl = tempFilePath
          
          try {
            const result = await executeSopTask({
              sopTaskId: task.id,
              action: 'AR_PHOTO',
              arPhotoUrl: photoUrl
            })
            
            uni.showToast({
              title: `拍照成功，获得${result.pointsEarned}积分！`,
              icon: 'success'
            })
            
            userStore.addPoints(result.pointsEarned)
            this.loadTasks()
          } catch (error) {
            console.error('拍照失败:', error)
            // 如果是 403 错误，提示用户登录
            if (error.message && error.message.includes('403')) {
              uni.showModal({
                title: '提示',
                content: '请先登录后再执行任务',
                showCancel: false
              })
            } else {
              uni.showToast({
                title: '拍照失败，请重试',
                icon: 'none'
              })
            }
          }
        }
      })
    }
  }
}
</script>

<style lang="scss" scoped>
@use '@/styles/_variables.scss' as *;
@use '@/styles/_mixins.scss' as *;

.container {
  min-height: 100vh;
  background: linear-gradient(to bottom, $background-color 0%, $card-background 100%);
  // 底部安全区域适配 - 考虑TabBar高度
  padding-bottom: calc(40rpx + 120rpx + env(safe-area-inset-bottom));
  opacity: 0;
  transition: opacity 0.5s ease-in-out;
}

.container.page-loaded {
  opacity: 1;
}

/* 动画定义 */
@keyframes fadeIn {
  from {
    opacity: 0;
  }
  to {
    opacity: 1;
  }
}

@keyframes fadeInUp {
  from {
    opacity: 0;
    transform: translateY(30rpx);
  }
  to {
    opacity: 1;
    transform: translateY(0);
  }
}

@keyframes spin {
  from {
    transform: rotate(0deg);
  }
  to {
    transform: rotate(360deg);
  }
}

.fade-in {
  animation: fadeIn 0.6s ease-out forwards;
}

.fade-in-up {
  animation: fadeInUp 0.6s ease-out forwards;
  opacity: 0;
}

// Header styles now handled by PageHeader component
// Loading state now handled by Loading component

.task-list {
  padding-top: $spacing-md;
}
</style>
