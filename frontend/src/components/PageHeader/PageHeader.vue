<template>
  <view class="page-header" :style="headerStyle">
    <!-- 装饰性背景图案 -->
    <view class="header-decoration"></view>
    
    <!-- 8.2 添加更多装饰性插图 - 植物和自然元素 -->
    <view class="decorative-elements">
      <view class="decorative-leaf leaf-1">🍃</view>
      <view class="decorative-leaf leaf-2">🌿</view>
      <view class="decorative-leaf leaf-3">🌱</view>
      <view class="decorative-circle circle-1"></view>
      <view class="decorative-circle circle-2"></view>
    </view>
    
    <!-- 头部内容 -->
    <view class="header-content">
      <view class="header-title" v-if="title">{{ title }}</view>
      <view class="header-subtitle" v-if="subtitle">{{ subtitle }}</view>
      <view class="header-slot" v-if="$slots.default">
        <slot></slot>
      </view>
    </view>
    
    <!-- 可选的插图图标 -->
    <view class="header-illustration" v-if="illustration">
      <text class="illustration-emoji">{{ illustration }}</text>
    </view>
  </view>
</template>

<script>
import { getStatusBarHeight } from '@/utils/responsive';

export default {
  name: 'PageHeader',
  props: {
    // 主标题
    title: {
      type: String,
      default: ''
    },
    // 副标题
    subtitle: {
      type: String,
      default: ''
    },
    // 自定义样式
    customStyle: {
      type: Object,
      default: () => ({})
    },
    // 装饰性插图 (emoji或图标)
    illustration: {
      type: String,
      default: ''
    }
  },
  data() {
    return {
      statusBarHeight: 20
    };
  },
  computed: {
    headerStyle() {
      return {
        paddingTop: `${this.statusBarHeight + 16}px`,
        ...this.customStyle
      };
    }
  },
  mounted() {
    this.statusBarHeight = getStatusBarHeight();
  }
};
</script>

<style lang="scss" scoped>
@use '@/styles/_variables.scss' as *;
@use '@/styles/_mixins.scss' as *;

.page-header {
  background: $gradient-header;
  padding: $spacing-lg;
  padding-bottom: $spacing-xl;
  color: #FFFFFF;
  position: relative;
  overflow: hidden;
  
  // 响应式字体大小调整
  @include small-screen {
    padding: $spacing-md;
    padding-bottom: $spacing-lg;
  }
  
  @include tablet {
    padding: $spacing-xl;
    padding-bottom: $spacing-xxl;
  }
  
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
  
  // 8.2 装饰性元素
  .decorative-elements {
    position: absolute;
    top: 0;
    left: 0;
    right: 0;
    bottom: 0;
    overflow: hidden;
    pointer-events: none;
    z-index: 0;
    
    .decorative-leaf {
      position: absolute;
      font-size: 48rpx;
      opacity: 0.25;
      animation: float 4s ease-in-out infinite;
      
      &.leaf-1 {
        top: 30rpx;
        right: 60rpx;
        animation-delay: 0s;
      }
      
      &.leaf-2 {
        top: 120rpx;
        right: 180rpx;
        font-size: 36rpx;
        animation-delay: 1s;
      }
      
      &.leaf-3 {
        bottom: 40rpx;
        left: 40rpx;
        font-size: 40rpx;
        animation-delay: 2s;
      }
    }
    
    .decorative-circle {
      position: absolute;
      border-radius: 50%;
      background: radial-gradient(circle, rgba(255, 255, 255, 0.1) 0%, transparent 70%);
      
      &.circle-1 {
        width: 200rpx;
        height: 200rpx;
        top: -80rpx;
        left: -60rpx;
      }
      
      &.circle-2 {
        width: 150rpx;
        height: 150rpx;
        bottom: -40rpx;
        right: 100rpx;
      }
    }
  }
  
  .header-content {
    position: relative;
    z-index: 1;
    flex: 1;
    
    .header-title {
      @include responsive-font($font-size-h1, 0.85, 1.15);
      font-weight: $font-weight-bold;
      margin-bottom: $spacing-xs;
      color: #FFFFFF;
      line-height: $line-height-tight;
    }
    
    .header-subtitle {
      @include responsive-font($font-size-body, 0.9, 1.1);
      opacity: 0.9;
      color: #FFFFFF;
      line-height: $line-height-normal;
    }
    
    .header-slot {
      margin-top: $spacing-sm;
    }
  }
  
  // 8.2 头部插图
  .header-illustration {
    position: absolute;
    right: $spacing-lg;
    top: 50%;
    transform: translateY(-50%);
    z-index: 1;
    
    .illustration-emoji {
      font-size: 120rpx;
      opacity: 0.9;
      filter: drop-shadow(0 4rpx 8rpx rgba(0, 0, 0, 0.1));
    }
  }
  
  @keyframes float {
    0%, 100% {
      transform: translateY(0) rotate(0deg);
    }
    50% {
      transform: translateY(-10rpx) rotate(5deg);
    }
  }
}
</style>
