<template>
  <view class="profile-page">
    <!-- 页面头部区域 -->
    <view class="profile-header">
      <!-- 装饰性背景图案 -->
      <view class="header-decoration"></view>
      <view class="header-decoration-2"></view>
      
      <!-- 用户信息区域 -->
      <view class="user-info" @click="handleLogin">
        <view class="avatar-wrapper">
          <image 
            class="user-avatar" 
            :src="userInfo.avatar || 'https://mmbiz.qpic.cn/mmbiz/icTdbqWNOwNRna42FI242Lcia07jQodd2FJGIYQfG0LAJGFxM4FbnQP6yfMxBgJ0F3YRqJCJ1aPAK2dQagdusBZg/0'" 
            mode="aspectFill"
          />
        </view>
        <view class="user-details">
          <text class="user-name">{{ userInfo.name }}</text>
          <text class="user-status">{{ userInfo.status }}</text>
        </view>
      </view>
      
      <!-- 装饰性插图 -->
      <view class="header-illustration">
        <text class="illustration-emoji">🌿</text>
      </view>
    </view>

    <!-- 数据统计卡片区域 -->
    <view class="stats-section">
      <view class="stats-cards">
        <view 
          class="stat-card" 
          v-for="(stat, index) in statsData" 
          :key="index"
        >
          <text class="stat-icon">{{ stat.icon }}</text>
          <text class="stat-value">{{ stat.value }}</text>
          <text class="stat-label">{{ stat.label }}</text>
        </view>
      </view>
    </view>
    
    <!-- 功能列表区域 -->
    <view class="function-section">
      <view 
        class="function-item" 
        v-for="(item, index) in functionList" 
        :key="index"
        @click="handleFunctionClick(item)"
      >
        <view class="function-left">
          <text class="function-icon">{{ item.icon }}</text>
          <text class="function-title">{{ item.title }}</text>
        </view>
        <text class="function-arrow">›</text>
      </view>
    </view>
  </view>
</template>

<script>
import { useUserStore } from '@/store/user'

export default {
  name: 'ProfilePage',
  data() {
    return {
      statsData: [
        {
          icon: '⭐',
          value: 0,
          label: '积分'
        },
        {
          icon: '✅',
          value: 0,
          label: '已完成'
        },
        {
          icon: '🎯',
          value: 0,
          label: '进行中'
        }
      ],
      functionList: [
        {
          icon: '📝',
          title: '我的上报',
          path: '/pages/patrol/my-reports'
        },
        {
          icon: '🏆',
          title: '我的成就',
          path: '/pages/profile/achievements'
        },
        {
          icon: '📊',
          title: '数据统计',
          path: '/pages/profile/stats'
        },
        {
          icon: '⚙️',
          title: '设置',
          path: '/pages/settings/index'
        },
        {
          icon: '❓',
          title: '帮助与反馈',
          path: '/pages/help/index'
        },
        {
          icon: 'ℹ️',
          title: '关于我们',
          path: '/pages/about/index'
        }
      ]
    };
  },
  computed: {
    userInfo() {
      const userStore = useUserStore()
      return {
        name: userStore.isLoggedIn ? userStore.userNickname : '点击登录',
        status: userStore.isLoggedIn ? `Lv.${userStore.userLevel} 清剿队员` : '登录体验更多功能',
        avatar: userStore.userAvatar
      }
    },
    userPoints() {
      const userStore = useUserStore()
      return userStore.userPoints
    }
  },
  onShow() {
    this.updateStats()
  },
  methods: {
    handleLogin() {
      const userStore = useUserStore()
      if (!userStore.isLoggedIn) {
        uni.navigateTo({
          url: '/pages/login/index'
        })
      }
    },
    updateStats() {
      // 更新积分显示
      this.statsData[0].value = this.userPoints
      
      // TODO: 获取真实任务统计数据
      // 这里暂时保持模拟数据，后续可以对接 API
    },
    handleFunctionClick(item) {
      const userStore = useUserStore()
      
      // 需要登录的功能
      const authRequired = ['/pages/patrol/my-reports']
      
      if (authRequired.includes(item.path) && !userStore.isLoggedIn) {
        uni.navigateTo({ url: '/pages/login/index' })
        return
      }

      if (item.path) {
        uni.navigateTo({
          url: item.path
        });
      } else {
        uni.showToast({
          title: '功能开发中',
          icon: 'none'
        });
      }
    }
  }
};
</script>

<style lang="scss" scoped>
@use '@/styles/_variables.scss' as *;
@use '@/styles/_mixins.scss' as *;

.profile-page {
  min-height: 100vh;
  background-color: $background-color;
}

/* 页面头部区域 */
.profile-header {
  background: $gradient-header;
  @include responsive-spacing(padding, $spacing-lg);
  padding-top: calc(var(--status-bar-height, 20px) + 32rpx);
  @include responsive-spacing(padding-bottom, $spacing-xl);
  position: relative;
  overflow: hidden;
  
  // 小屏设备优化
  @include small-screen {
    padding-top: calc(var(--status-bar-height, 20px) + 24rpx);
  }
  
  /* 装饰性背景图案 */
  .header-decoration {
    position: absolute;
    top: -50%;
    right: -20%;
    width: 400rpx;
    height: 400rpx;
    background: radial-gradient(circle, rgba(255, 255, 255, 0.15) 0%, transparent 70%);
    border-radius: 50%;
    pointer-events: none;
  }
  
  .header-decoration-2 {
    position: absolute;
    bottom: -30%;
    left: -15%;
    width: 300rpx;
    height: 300rpx;
    background: radial-gradient(circle, rgba(255, 255, 255, 0.1) 0%, transparent 70%);
    border-radius: 50%;
    pointer-events: none;
  }
  
  /* 用户信息区域 */
  .user-info {
    @include flex-start;
    position: relative;
    z-index: 1;
    
    .avatar-wrapper {
      width: 140rpx;
      height: 140rpx;
      border-radius: $radius-round;
      background: #FFFFFF;
      padding: 8rpx;
      box-shadow: 0 4rpx 16rpx rgba(0, 0, 0, 0.15);
      @include responsive-spacing(margin-right, $spacing-md);
      
      // 小屏设备缩小头像
      @include small-screen {
        width: 120rpx;
        height: 120rpx;
      }
      
      // 平板设备放大头像
      @include tablet {
        width: 160rpx;
        height: 160rpx;
      }
      
      .user-avatar {
        width: 100%;
        height: 100%;
        border-radius: $radius-round;
        background-color: $background-green;
      }
    }
    
    .user-details {
      flex: 1;
      display: flex;
      flex-direction: column;
      justify-content: center;
      gap: $spacing-xs;
      
      .user-name {
        @include responsive-font($font-size-h2, 0.85, 1.15);
        font-weight: $font-weight-bold;
        color: #FFFFFF;
      }
      
      .user-status {
        @include responsive-font($font-size-body, 0.9, 1.1);
        color: rgba(255, 255, 255, 0.9);
      }
    }
  }
  
  /* 装饰性插图 */
  .header-illustration {
    position: absolute;
    bottom: $spacing-md;
    right: $spacing-md;
    z-index: 1;
    
    .illustration-emoji {
      font-size: 120rpx;
      opacity: 0.3;
      filter: drop-shadow(0 4rpx 8rpx rgba(0, 0, 0, 0.1));
    }
  }
}

/* 数据统计卡片区域 */
.stats-section {
  margin-top: -$spacing-lg;
  @include responsive-spacing(padding, 0 $spacing-md);
  position: relative;
  z-index: 2;
  
  .stats-cards {
    display: grid;
    grid-template-columns: repeat(3, 1fr);
    @include responsive-spacing(gap, $spacing-sm);
    
    .stat-card {
      background: $card-background;
      border-radius: $radius-lg;
      padding: $spacing-lg $spacing-md;
      box-shadow: $shadow-card;
      display: flex;
      flex-direction: column;
      align-items: center;
      gap: $spacing-xs;
      transition: all $transition-normal ease;
      
      &:active {
        transform: scale(0.96);
        box-shadow: $shadow-sm;
      }
      
      .stat-icon {
        font-size: 64rpx;
        line-height: 1;
      }
      
      .stat-value {
        font-size: $font-size-h2;
        font-weight: $font-weight-bold;
        color: $primary-green;
        line-height: 1;
      }
      
      .stat-label {
        font-size: $font-size-small;
        color: $text-secondary;
      }
    }
  }
}

/* 功能列表区域 */
.function-section {
  @include responsive-spacing(margin-top, $spacing-md);
  padding: 0 $spacing-md;
  // 底部安全区域适配 - 考虑TabBar高度
  padding-bottom: calc($spacing-md + 120rpx + env(safe-area-inset-bottom));
  
  .function-item {
    background: $card-background;
    border-radius: $radius-lg;
    padding: $spacing-lg $spacing-md;
    margin-bottom: $spacing-sm;
    box-shadow: $shadow-card;
    display: flex;
    align-items: center;
    justify-content: space-between;
    transition: all $transition-normal ease;
    
    &:active {
      transform: scale(0.98);
      background: $background-green;
    }
    
    .function-left {
      @include flex-start;
      gap: $spacing-md;
      
      .function-icon {
        font-size: 48rpx;
        line-height: 1;
      }
      
      .function-title {
        font-size: $font-size-body;
        color: $text-primary;
        font-weight: $font-weight-medium;
      }
    }
    
    .function-arrow {
      font-size: 56rpx;
      color: $text-disabled;
      line-height: 1;
      font-weight: 300;
    }
  }
}
</style>
