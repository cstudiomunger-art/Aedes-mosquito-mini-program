<template>
  <view class="container">
    <PageHeader title="帮助与反馈" subtitle="常见问题与意见反馈" illustration="❓" />
    
    <view class="content-area">
      <!-- 常见问题 -->
      <view class="section-title">常见问题</view>
      <view class="faq-list">
        <view 
          class="faq-item" 
          v-for="(item, index) in faqs" 
          :key="index"
          @click="toggleFaq(index)"
        >
          <view class="faq-header">
            <text class="question">{{ item.question }}</text>
            <text class="arrow" :class="{ expanded: item.expanded }">›</text>
          </view>
          <view class="faq-content" v-if="item.expanded">
            <text>{{ item.answer }}</text>
          </view>
        </view>
      </view>

      <!-- 意见反馈 -->
      <view class="section-title">意见反馈</view>
      <view class="feedback-form">
        <textarea 
          class="feedback-input" 
          placeholder="请描述您遇到的问题或建议..." 
          v-model="feedbackContent"
          maxlength="200"
        />
        <view class="word-count">{{ feedbackContent.length }}/200</view>
        <button 
          class="submit-btn" 
          :disabled="!feedbackContent.trim()"
          @click="submitFeedback"
        >提交反馈</button>
      </view>
    </view>
  </view>
</template>

<script>
import { PageHeader } from '@/components/UI'
import { getActiveFaqs } from '@/api/faq'

export default {
  components: {
    PageHeader
  },
  data() {
    return {
      loading: false,
      feedbackContent: '',
      faqs: []
    }
  },
  mounted() {
    this.loadFaqs()
  },
  methods: {
    async loadFaqs() {
      // 检查用户是否已登录
      const userStore = useUserStore()
      if (!userStore.isLoggedIn) {
        uni.showModal({
          title: '需要登录',
          content: '请先登录后再查看帮助',
          confirmText: '去登录',
          success: (res) => {
            if (res.confirm) {
              uni.navigateTo({ url: '/pages/login/index' })
            }
          }
        })
        return
      }

      this.loading = true
      try {
        const res = await getActiveFaqs()
        if (res) {
          this.faqs = res.map(faq => ({
            question: faq.question,
            answer: faq.answer,
            expanded: false
          }))
        }
      } catch (error) {
        console.error('加载FAQ失败:', error)
        if (error.message && error.message.includes('403')) {
          uni.showModal({
            title: '需要登录',
            content: '登录已过期，请重新登录',
            confirmText: '去登录',
            success: (res) => {
              if (res.confirm) {
                uni.navigateTo({ url: '/pages/login/index' })
              }
            }
          })
        }
      } finally {
        this.loading = false
      }
    },
    toggleFaq(index) {
      this.faqs[index].expanded = !this.faqs[index].expanded
    },
    submitFeedback() {
      if (!this.feedbackContent.trim()) return
      
      uni.showLoading({ title: '提交中' })
      setTimeout(() => {
        uni.hideLoading()
        uni.showToast({ title: '感谢您的反馈', icon: 'success' })
        this.feedbackContent = ''
      }, 1000)
    }
  }
}
</script>

<style lang="scss" scoped>
@use '@/styles/_variables.scss' as *;
@use '@/styles/_mixins.scss' as *;

.container {
  min-height: 100vh;
  background: $background-color;
  padding-bottom: env(safe-area-inset-bottom);
}

.content-area {
  padding: $spacing-md;
}

.section-title {
  font-size: $font-size-h3;
  font-weight: bold;
  color: $text-primary;
  margin-bottom: $spacing-md;
  margin-top: $spacing-lg;
  
  &:first-child {
    margin-top: 0;
  }
}

.faq-list {
  display: flex;
  flex-direction: column;
  gap: $spacing-sm;

  .faq-item {
    background: $card-background;
    border-radius: $radius-md;
    overflow: hidden;
    box-shadow: $shadow-sm;

    .faq-header {
      padding: $spacing-md;
      display: flex;
      justify-content: space-between;
      align-items: center;

      .question {
        font-size: $font-size-body;
        font-weight: 500;
        color: $text-primary;
      }

      .arrow {
        font-size: 32rpx;
        color: $text-secondary;
        transition: transform 0.3s ease;

        &.expanded {
          transform: rotate(90deg);
        }
      }
    }

    .faq-content {
      padding: 0 $spacing-md $spacing-md;
      font-size: $font-size-small;
      color: $text-secondary;
      line-height: 1.6;
      border-top: 1rpx solid $background-color;
      padding-top: $spacing-sm;
    }
  }
}

.feedback-form {
  background: $card-background;
  border-radius: $radius-lg;
  padding: $spacing-md;
  box-shadow: $shadow-sm;

  .feedback-input {
    width: 100%;
    height: 240rpx;
    font-size: $font-size-body;
    color: $text-primary;
    margin-bottom: $spacing-sm;
  }

  .word-count {
    text-align: right;
    font-size: $font-size-mini;
    color: $text-secondary;
    margin-bottom: $spacing-md;
  }

  .submit-btn {
    background: $primary-green;
    color: #fff;
    border-radius: $radius-round;
    font-size: $font-size-body;
    
    &[disabled] {
      background: #ccc;
      color: #fff;
    }
  }
}
</style>
