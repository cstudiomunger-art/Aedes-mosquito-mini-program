<template>
  <view class="container">
    <!-- 顶部导航栏 -->
    <view class="custom-nav" :style="{ paddingTop: statusBarHeight + 'px' }">
      <view class="nav-content">
        <view class="nav-left" @click="goBack">
          <text class="icon">←</text>
        </view>
        <text class="nav-title">活动报名</text>
        <view class="nav-right">
          <text class="icon">⋯</text>
          <text class="icon" @click="handleShare">↗</text>
        </view>
      </view>
    </view>

    <view class="content-area" :style="{ paddingTop: (statusBarHeight + 44) + 'px' }">
      <Loading v-if="loading" />
      <view v-else-if="event" class="event-detail">
        <!-- 活动卡片 -->
        <view class="event-card">
          <view class="event-header">
            <image class="event-cover" :src="event.coverImage" mode="aspectFill" />
            <view class="badge">{{ event.category || '活动' }}</view>
          </view>
          <view class="event-info">
            <text class="event-title">{{ event.title }}</text>
            <text class="event-subtitle">{{ event.subtitle || event.description }}</text>
            <view class="event-stats">
              <text class="stat-item">已报名：{{ event.currentParticipants }}</text>
              <view class="detail-link" @click="scrollToDetail">
                <text>活动详情</text>
                <text class="arrow">›</text>
              </view>
            </view>
          </view>
        </view>

        <!-- 活动详细信息 -->
        <view class="detail-section">
          <view class="section-title">活动信息</view>
          <view class="info-list">
            <view class="info-item">
              <text class="label">📍 活动地点</text>
              <text class="value">{{ event.location }}</text>
            </view>
            <view class="info-item">
              <text class="label">🕐 活动时间</text>
              <text class="value">{{ event.startTime }}</text>
            </view>
            <view class="info-item">
              <text class="label">👥 报名人数</text>
              <text class="value">{{ event.currentParticipants }}/{{ event.maxParticipants }}</text>
            </view>
            <view class="info-item" v-if="event.fee">
              <text class="label">💰 活动费用</text>
              <text class="value">{{ event.fee }}</text>
            </view>
          </view>
        </view>

        <!-- 活动详情 -->
        <view class="detail-section">
          <view class="section-title">活动详情</view>
          <view class="detail-content">
            <rich-text :nodes="event.content" />
          </view>
        </view>

        <!-- 报名须知 -->
        <view class="detail-section" v-if="event.notes">
          <view class="section-title">报名须知</view>
          <view class="notes-content">
            <text>{{ event.notes }}</text>
          </view>
        </view>
      </view>
    </view>

    <!-- 底部操作栏 -->
    <view class="bottom-bar" v-if="event">
      <view class="price-info" v-if="event.fee">
        <text class="label">费用</text>
        <text class="price">{{ event.fee }}</text>
      </view>
      <view class="action-buttons">
        <button 
          class="register-btn" 
          :class="{ disabled: !canRegister }"
          @click="handleRegister"
          :disabled="!canRegister"
        >
          {{ getButtonText() }}
        </button>
      </view>
    </view>
  </view>
</template>

<script>
import { Loading } from '@/components/UI'
import { useUserStore } from '@/store/user'
import { getEvent, checkRegistrationStatus, registerEvent } from '@/api/event'

export default {
  components: {
    Loading
  },
  data() {
    return {
      loading: true,
      eventId: null,
      event: null,
      statusBarHeight: 20,
      hasRegistered: false
    }
  },
  computed: {
    canRegister() {
      if (!this.event) return false
      if (this.hasRegistered) return false
      if (this.event.status !== 'published') return false
      if (this.event.currentParticipants >= this.event.maxParticipants) return false
      return true
    }
  },
  onLoad(options) {
    this.eventId = options.id
    this.getSystemInfo()
    this.loadEvent()
  },
  methods: {
    getSystemInfo() {
      const systemInfo = uni.getSystemInfoSync()
      this.statusBarHeight = systemInfo.statusBarHeight || 20
    },
    async loadEvent() {
      this.loading = true
      try {
        const res = await getEvent(this.eventId)
        
        if (res) {
          this.event = res
          await this.checkRegistrationStatus()
        }
      } catch (error) {
        console.error('加载失败:', error)
        uni.showToast({ title: '加载失败', icon: 'none' })
      } finally {
        this.loading = false
      }
    },
    async checkRegistrationStatus() {
      try {
        const userStore = useUserStore()
        if (!userStore.isLoggedIn) return

        const res = await checkRegistrationStatus(this.eventId)
        
        if (res) {
          this.hasRegistered = res.registered
        }
      } catch (error) {
        // 忽略错误
      }
    },
    getButtonText() {
      if (this.hasRegistered) return '已报名'
      if (this.event.status !== 'published') return '报名已结束'
      if (this.event.currentParticipants >= this.event.maxParticipants) return '名额已满'
      return '立即报名'
    },
    async handleRegister() {
      if (!this.canRegister) return
      
      const userStore = useUserStore()
      if (!userStore.isLoggedIn) {
        uni.navigateTo({ url: '/pages/login/index' })
        return
      }

      uni.showModal({
        title: '确认报名',
        content: `确定要报名参加"${this.event.title}"吗？`,
        success: async (res) => {
          if (res.confirm) {
            try {
              await registerEvent(this.eventId)
              this.hasRegistered = true
              uni.showToast({ title: '报名成功', icon: 'success' })
              this.loadEvent()
            } catch (error) {
              uni.showToast({ title: '报名失败', icon: 'none' })
            }
          }
        }
      })
    },
    formatTime(time) {
      if (!time) return ''
      return time.replace('T', ' ').substring(0, 16)
    },
    handleShare() {
      uni.showShareMenu()
    },
    goBack() {
      uni.navigateBack()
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
  padding-bottom: 120rpx;
}

.custom-nav {
  position: fixed;
  top: 0;
  left: 0;
  width: 100%;
  background: linear-gradient(135deg, #8BC34A 0%, #7CB342 100%);
  z-index: 100;

  .nav-content {
    height: 88rpx;
    display: flex;
    align-items: center;
    justify-content: space-between;
    padding: 0 $spacing-md;

    .nav-left, .nav-right {
      display: flex;
      align-items: center;
      gap: $spacing-lg;
      min-width: 100rpx;
    }

    .nav-right {
      justify-content: flex-end;
    }

    .icon {
      color: #fff;
      font-size: 40rpx;
      font-weight: 300;
    }

    .nav-title {
      font-size: $font-size-h3;
      font-weight: bold;
      color: #fff;
    }
  }
}

.content-area {
  padding: $spacing-md;
}

.event-card {
  background: $card-background;
  border-radius: $radius-lg;
  overflow: hidden;
  box-shadow: $shadow-card;
  margin-bottom: $spacing-lg;

  .event-header {
    position: relative;

    .event-cover {
      width: 100%;
      height: 360rpx;
    }

    .badge {
      position: absolute;
      top: $spacing-md;
      left: $spacing-md;
      background: #FFB74D;
      color: #fff;
      padding: 8rpx 16rpx;
      border-radius: $radius-sm;
      font-size: $font-size-small;
      font-weight: bold;
    }
  }

  .event-info {
    padding: $padding-card;

    .event-title {
      display: block;
      font-size: $font-size-h2;
      font-weight: bold;
      color: $text-primary;
      margin-bottom: $spacing-sm;
    }

    .event-subtitle {
      display: block;
      font-size: $font-size-body;
      color: $text-secondary;
      margin-bottom: $spacing-lg;
    }

    .event-stats {
      display: flex;
      justify-content: space-between;
      align-items: center;

      .stat-item {
        font-size: $font-size-body;
        color: $text-secondary;
      }

      .detail-link {
        display: flex;
        align-items: center;
        gap: 4rpx;
        color: #FF6B6B;
        font-size: $font-size-body;

        .arrow {
          font-size: 32rpx;
        }
      }
    }
  }
}

.detail-section {
  background: $card-background;
  border-radius: $radius-lg;
  padding: $padding-card;
  margin-bottom: $spacing-lg;

  .section-title {
    font-size: $font-size-h3;
    font-weight: bold;
    color: $text-primary;
    margin-bottom: $spacing-lg;
    padding-bottom: $spacing-sm;
    border-bottom: 2rpx solid $background-color;
  }

  .info-list {
    display: flex;
    flex-direction: column;
    gap: $spacing-lg;

    .info-item {
      display: flex;
      justify-content: space-between;
      align-items: center;

      .label {
        font-size: $font-size-body;
        color: $text-secondary;
      }

      .value {
        font-size: $font-size-body;
        color: $text-primary;
        font-weight: 500;
      }
    }
  }

  .detail-content, .notes-content {
    font-size: $font-size-body;
    color: $text-secondary;
    line-height: 1.8;
  }

  .notes-content {
    white-space: pre-line;
  }
}

.bottom-bar {
  position: fixed;
  bottom: 0;
  left: 0;
  width: 100%;
  background: #fff;
  padding: $spacing-md $spacing-lg;
  padding-bottom: calc(#{$spacing-md} + env(safe-area-inset-bottom));
  box-shadow: 0 -4rpx 12rpx rgba(0,0,0,0.08);
  display: flex;
  align-items: center;
  gap: $spacing-lg;
  z-index: 99;

  .price-info {
    display: flex;
    flex-direction: column;

    .label {
      font-size: $font-size-small;
      color: $text-secondary;
    }

    .price {
      font-size: $font-size-h2;
      color: #FF6B6B;
      font-weight: bold;
    }
  }

  .action-buttons {
    flex: 1;

    .register-btn {
      width: 100%;
      background: linear-gradient(135deg, #8BC34A 0%, #7CB342 100%);
      color: #fff;
      border: none;
      border-radius: $radius-round;
      padding: $spacing-md;
      font-size: $font-size-h3;
      font-weight: bold;

      &.disabled {
        background: #ccc;
        color: #999;
      }
    }
  }
}
</style>
