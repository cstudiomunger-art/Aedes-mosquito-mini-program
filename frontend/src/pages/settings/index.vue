<template>
  <view class="container">
    <PageHeader title="设置" subtitle="应用偏好设置" illustration="⚙️" />
    
    <view class="content-area">
      <view class="settings-group">
        <view class="group-title">通用</view>
        <view class="setting-item">
          <text class="item-label">消息通知</text>
          <switch :checked="notificationsEnabled" color="#4CAF50" @change="toggleNotifications" />
        </view>
        <view class="setting-item" @click="clearCache">
          <text class="item-label">清除缓存</text>
          <text class="item-value">{{ cacheSize }}</text>
        </view>
      </view>

      <view class="settings-group">
        <view class="group-title">账号</view>
        <view class="setting-item" @click="navigateToProfile">
          <text class="item-label">个人资料</text>
          <text class="arrow">›</text>
        </view>
        <view class="setting-item" @click="navigateToSecurity">
          <text class="item-label">账号安全</text>
          <text class="arrow">›</text>
        </view>
      </view>

      <view class="logout-section">
        <button class="logout-btn" @click="handleLogout">退出登录</button>
      </view>
    </view>
  </view>
</template>

<script>
import { PageHeader } from '@/components/UI'
import { useUserStore } from '@/store/user'

export default {
  components: {
    PageHeader
  },
  data() {
    return {
      notificationsEnabled: true,
      cacheSize: '2.5MB'
    }
  },
  methods: {
    toggleNotifications(e) {
      this.notificationsEnabled = e.detail.value
      uni.showToast({
        title: this.notificationsEnabled ? '已开启通知' : '已关闭通知',
        icon: 'none'
      })
    },
    clearCache() {
      uni.showModal({
        title: '清除缓存',
        content: '确定要清除应用缓存吗？',
        success: (res) => {
          if (res.confirm) {
            uni.showLoading({ title: '清理中' })
            setTimeout(() => {
              this.cacheSize = '0KB'
              uni.hideLoading()
              uni.showToast({ title: '清理完成', icon: 'success' })
            }, 1000)
          }
        }
      })
    },
    navigateToProfile() {
      uni.showToast({ title: '功能开发中', icon: 'none' })
    },
    navigateToSecurity() {
      uni.showToast({ title: '功能开发中', icon: 'none' })
    },
    handleLogout() {
      uni.showModal({
        title: '退出登录',
        content: '确定要退出当前账号吗？',
        success: (res) => {
          if (res.confirm) {
            const userStore = useUserStore()
            userStore.logout()
            uni.reLaunch({ url: '/pages/index/index' })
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
  background: $background-color;
  padding-bottom: env(safe-area-inset-bottom);
}

.content-area {
  padding: $spacing-md;
}

.settings-group {
  background: $card-background;
  border-radius: $radius-lg;
  overflow: hidden;
  margin-bottom: $spacing-lg;
  box-shadow: $shadow-sm;

  .group-title {
    padding: $spacing-md;
    font-size: $font-size-small;
    color: $text-secondary;
    background: #f9f9f9;
    border-bottom: 1rpx solid $background-color;
  }

  .setting-item {
    display: flex;
    justify-content: space-between;
    align-items: center;
    padding: $spacing-md;
    border-bottom: 1rpx solid $background-color;

    &:last-child {
      border-bottom: none;
    }

    &:active {
      background: $background-color;
    }

    .item-label {
      font-size: $font-size-body;
      color: $text-primary;
    }

    .item-value {
      font-size: $font-size-body;
      color: $text-secondary;
    }

    .arrow {
      font-size: 32rpx;
      color: $text-disabled;
    }
  }
}

.logout-section {
  margin-top: $spacing-xl;

  .logout-btn {
    background: #fff;
    color: #FF6B6B;
    border: none;
    border-radius: $radius-lg;
    font-size: $font-size-body;
    box-shadow: $shadow-sm;

    &:after {
      border: none;
    }
  }
}
</style>
