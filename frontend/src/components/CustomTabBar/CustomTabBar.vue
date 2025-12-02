<template>
  <view class="custom-tabbar" :style="{ paddingBottom: safeAreaBottom }">
    <view
      v-for="(item, index) in tabList"
      :key="index"
      class="tab-item"
      :class="{ active: currentIndex === index }"
      @tap="switchTab(index)"
    >
      <image
        class="tab-icon"
        :class="{ 'tab-icon-active': currentIndex === index }"
        :src="currentIndex === index ? item.selectedIconPath : item.iconPath"
        mode="aspectFit"
      />
      <text class="tab-label" :class="{ 'tab-label-active': currentIndex === index }">
        {{ item.text }}
      </text>
    </view>
  </view>
</template>

<script>
export default {
  name: 'CustomTabBar',
  props: {
    current: {
      type: Number,
      default: 0
    }
  },
  data() {
    return {
      currentIndex: 0,
      safeAreaBottom: '0px',
      tabList: [
        {
          pagePath: '/pages/index/index',
          iconPath: '/static/tabbar/home.png',
          selectedIconPath: '/static/tabbar/home-active.png',
          text: '指挥中心'
        },
        {
          pagePath: '/pages/plan/index',
          iconPath: '/static/tabbar/plan.png',
          selectedIconPath: '/static/tabbar/plan-active.png',
          text: '展示台'
        },
        {
          pagePath: '/pages/profile/index',
          iconPath: '/static/tabbar/profile.png',
          selectedIconPath: '/static/tabbar/profile-active.png',
          text: '我的成就'
        }
      ]
    };
  },
  watch: {
    current: {
      immediate: true,
      handler(val) {
        this.currentIndex = val;
      }
    }
  },
  mounted() {
    this.updateSafeArea();
  },
  onShow() {
    // 页面显示时更新安全区域（处理横竖屏切换）
    this.updateSafeArea();
  },
  methods: {
    updateSafeArea() {
      try {
        const systemInfo = uni.getSystemInfoSync();
        // 优先使用 safeAreaInsets
        if (systemInfo.safeAreaInsets && systemInfo.safeAreaInsets.bottom) {
          this.safeAreaBottom = `${systemInfo.safeAreaInsets.bottom}px`;
        } else if (systemInfo.safeArea) {
          // 兼容旧版本API
          const bottom = systemInfo.screenHeight - systemInfo.safeArea.bottom;
          this.safeAreaBottom = `${bottom}px`;
        } else {
          this.safeAreaBottom = '0px';
        }
      } catch (e) {
        console.error('获取安全区域失败:', e);
        this.safeAreaBottom = '0px';
      }
    },
    switchTab(index) {
      if (this.currentIndex === index) {
        return;
      }
      
      this.currentIndex = index;
      const item = this.tabList[index];
      
      uni.switchTab({
        url: item.pagePath
      });
    }
  }
};
</script>

<style lang="scss" scoped>
@import '@/styles/_variables.scss';

.custom-tabbar {
  position: fixed;
  bottom: 0;
  left: 0;
  right: 0;
  height: 120rpx;
  background: #FFFFFF;
  border-top: 1rpx solid $divider-color;
  display: flex;
  box-shadow: 0 -4rpx 16rpx rgba(0, 0, 0, 0.04);
  z-index: $z-index-fixed;
  
  // 确保在所有平台正确处理安全区域
  // padding-bottom 通过 :style 动态设置
  
  // 小屏设备优化
  @include small-screen {
    height: 110rpx;
  }
  
  // 平板设备优化
  @include tablet {
    height: 140rpx;
  }
  
  .tab-item {
    flex: 1;
    display: flex;
    flex-direction: column;
    align-items: center;
    justify-content: center;
    gap: 8rpx;
    position: relative;
    transition: all 0.3s ease;
    
    // 点击反馈效果
    &:active {
      transform: scale(0.95);
    }
    
    .tab-icon {
      width: 48rpx;
      height: 48rpx;
      transition: transform 0.3s cubic-bezier(0.68, -0.55, 0.265, 1.55);
      
      &.tab-icon-active {
        transform: scale(1.15);
        animation: iconBounce 0.5s ease;
      }
    }
    
    .tab-label {
      font-size: 20rpx;
      color: $text-secondary;
      transition: all 0.3s ease;
      font-weight: $font-weight-regular;
      
      &.tab-label-active {
        color: $primary-green;
        font-weight: $font-weight-medium;
        transform: scale(1.05);
      }
    }
    
    // 选中状态的顶部指示器
    &.active::before {
      content: '';
      position: absolute;
      top: 0;
      left: 50%;
      transform: translateX(-50%);
      width: 60rpx;
      height: 6rpx;
      background: linear-gradient(90deg, $primary-green 0%, $primary-green-light 100%);
      border-radius: 0 0 6rpx 6rpx;
      animation: slideDown 0.3s ease;
    }
  }
}

// 图标弹跳动画
@keyframes iconBounce {
  0% {
    transform: scale(1);
  }
  50% {
    transform: scale(1.2);
  }
  100% {
    transform: scale(1.15);
  }
}

// 指示器滑入动画
@keyframes slideDown {
  0% {
    transform: translateX(-50%) translateY(-6rpx);
    opacity: 0;
  }
  100% {
    transform: translateX(-50%) translateY(0);
    opacity: 1;
  }
}
</style>
