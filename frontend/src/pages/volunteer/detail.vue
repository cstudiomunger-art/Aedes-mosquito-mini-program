<template>
  <view class="container">
    <!-- 顶部导航栏 -->
    <view class="custom-nav" :style="{ paddingTop: statusBarHeight + 'px' }">
      <view class="nav-content">
        <view class="nav-left" @click="goBack">
          <text class="icon">←</text>
        </view>
        <text class="nav-title">志愿活动详情</text>
        <view class="nav-right">
          <text class="icon" @click="handleShare">↗</text>
        </view>
      </view>
    </view>

    <view class="content-area" :style="{ paddingTop: (statusBarHeight + 44) + 'px' }">
      <Loading v-if="loading" />
      <view v-else-if="activity" class="activity-detail">
        <!-- 活动卡片 -->
        <view class="activity-card">
          <image v-if="activity.coverImage" class="activity-cover" :src="activity.coverImage" mode="aspectFill" />
          <view class="activity-info">
            <text class="activity-title">{{ activity.title }}</text>
            <text class="activity-desc">{{ activity.description }}</text>
            <view class="service-hours">
              <text class="icon">⏱️</text>
              <text>服务时长：{{ activity.serviceHours }} 小时</text>
            </view>
          </view>
        </view>

        <!-- 活动信息 -->
        <view class="detail-section">
          <view class="section-title">活动信息</view>
          <view class="info-list">
            <view class="info-item">
              <text class="label">📍 活动地点</text>
              <text class="value">{{ activity.location }}</text>
            </view>
            <view class="info-item">
              <text class="label">🕐 开始时间</text>
              <text class="value">{{ formatTime(activity.startTime) }}</text>
            </view>
            <view class="info-item">
              <text class="label">🕐 结束时间</text>
              <text class="value">{{ formatTime(activity.endTime) }}</text>
            </view>
            <view class="info-item">
              <text class="label">👥 招募人数</text>
              <text class="value">{{ activity.currentParticipants }}/{{ activity.maxParticipants }}</text>
            </view>
          </view>
        </view>

        <!-- 活动详情 -->
        <view class="detail-section" v-if="activity.description">
          <view class="section-title">活动详情</view>
          <view class="detail-content">
            <text>{{ activity.description }}</text>
          </view>
        </view>
      </view>
    </view>

    <!-- 底部操作栏 -->
    <view class="bottom-bar" v-if="activity">
      <view class="service-info">
        <text class="label">服务时长</text>
        <text class="hours">{{ activity.serviceHours }}h</text>
      </view>
      <button 
        class="join-btn" 
        :class="{ disabled: !canJoin }"
        @click="handleJoin"
        :disabled="!canJoin"
      >
        {{ getButtonText() }}
      </button>
    </view>
  </view>
</template>

<script>
import { Loading } from '@/components/UI'
import { useUserStore } from '@/store/user'
import { getVolunteerActivity, checkParticipationStatus, joinActivity } from '@/api/volunteer'

export default {
  components: {
    Loading
  },
  data() {
    return {
      loading: true,
      activityId: null,
      activity: null,
      statusBarHeight: 20,
      hasJoined: false
    }
  },
  computed: {
    canJoin() {
      if (!this.activity) return false
      if (this.hasJoined) return false
      if (this.activity.status !== 'recruiting') return false
      if (this.activity.currentParticipants >= this.activity.maxParticipants) return false
      return true
    }
  },
  onLoad(options) {
    this.activityId = options.id
    this.getSystemInfo()
    this.loadActivity()
  },
  methods: {
    getSystemInfo() {
      const systemInfo = uni.getSystemInfoSync()
      this.statusBarHeight = systemInfo.statusBarHeight || 20
    },
    async loadActivity() {
      this.loading = true
      try {
        const res = await getVolunteerActivity(this.activityId)
        
        if (res) {
          this.activity = res
          await this.checkJoinStatus()
        }
      } catch (error) {
        console.error('加载失败:', error)
        uni.showToast({ title: '加载失败', icon: 'none' })
      } finally {
        this.loading = false
      }
    },
    async checkJoinStatus() {
      try {
        const userStore = useUserStore()
        const userId = userStore.userId
        if (!userId) return

        const res = await checkParticipationStatus(this.activityId, userId)
        
        if (res) {
          this.hasJoined = true
        }
      } catch (error) {
        // 未参与
      }
    },
    getButtonText() {
      if (this.hasJoined) return '已报名'
      if (this.activity.status !== 'recruiting') return '招募已结束'
      if (this.activity.currentParticipants >= this.activity.maxParticipants) return '名额已满'
      return '立即参加'
    },
    async handleJoin() {
      if (!this.canJoin) return
      
      const userStore = useUserStore()
      if (!userStore.isLoggedIn) {
        uni.navigateTo({ url: '/pages/login/index' })
        return
      }

      uni.showModal({
        title: '确认参加',
        content: '确定要参加此志愿活动吗？',
        success: async (res) => {
          if (res.confirm) {
            try {
              const userId = userStore.userId
              await joinActivity(this.activityId, userId)
              this.hasJoined = true
              uni.showToast({ title: '报名成功', icon: 'success' })
              this.loadActivity()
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
  background: linear-gradient(135deg, #FF9800 0%, #FF6F00 100%);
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
      min-width: 80rpx;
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

.activity-card {
  background: $card-background;
  border-radius: $radius-lg;
  overflow: hidden;
  box-shadow: $shadow-card;
  margin-bottom: $spacing-lg;

  .activity-cover {
    width: 100%;
    height: 360rpx;
  }

  .activity-info {
    padding: $padding-card;

    .activity-title {
      display: block;
      font-size: $font-size-h2;
      font-weight: bold;
      color: $text-primary;
      margin-bottom: $spacing-sm;
    }

    .activity-desc {
      display: block;
      font-size: $font-size-body;
      color: $text-secondary;
      margin-bottom: $spacing-lg;
      line-height: 1.6;
    }

    .service-hours {
      display: flex;
      align-items: center;
      gap: $spacing-sm;
      color: #FF9800;
      font-weight: bold;

      .icon {
        font-size: 32rpx;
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

  .detail-content {
    font-size: $font-size-body;
    color: $text-secondary;
    line-height: 1.8;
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

  .service-info {
    display: flex;
    flex-direction: column;

    .label {
      font-size: $font-size-small;
      color: $text-secondary;
    }

    .hours {
      font-size: $font-size-h2;
      color: #FF9800;
      font-weight: bold;
    }
  }

  .join-btn {
    flex: 1;
    background: linear-gradient(135deg, #FF9800 0%, #FF6F00 100%);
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
</style>
