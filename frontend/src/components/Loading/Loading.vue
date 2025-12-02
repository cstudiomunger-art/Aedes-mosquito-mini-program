<template>
  <view class="loading-container" :class="containerClass">
    <view class="loading-content">
      <!-- 加载动画 -->
      <view class="loading-spinner" :class="sizeClass">
        <view class="spinner-circle"></view>
        <view class="spinner-leaf" v-for="n in 8" :key="n" :style="getLeafStyle(n)"></view>
      </view>
      
      <!-- 加载文字 -->
      <text class="loading-text" v-if="text">{{ text }}</text>
    </view>
  </view>
</template>

<script>
export default {
  name: 'Loading',
  props: {
    // 加载文字
    text: {
      type: String,
      default: '加载中...'
    },
    // 尺寸: small, medium, large
    size: {
      type: String,
      default: 'medium',
      validator: (value) => ['small', 'medium', 'large'].includes(value)
    },
    // 是否全屏显示
    fullscreen: {
      type: Boolean,
      default: false
    },
    // 是否显示遮罩
    overlay: {
      type: Boolean,
      default: false
    }
  },
  computed: {
    containerClass() {
      return {
        'fullscreen': this.fullscreen,
        'with-overlay': this.overlay
      }
    },
    sizeClass() {
      return `size-${this.size}`
    }
  },
  methods: {
    getLeafStyle(index) {
      const rotation = (index - 1) * 45
      const delay = (index - 1) * 0.125
      return {
        transform: `rotate(${rotation}deg) translateY(-150%)`,
        animationDelay: `${delay}s`
      }
    }
  }
}
</script>

<style lang="scss" scoped>
@use '@/styles/_variables.scss' as *;
@use '@/styles/_mixins.scss' as *;

.loading-container {
  @include flex-center;
  padding: $spacing-xl 0;
  
  &.fullscreen {
    position: fixed;
    top: 0;
    left: 0;
    right: 0;
    bottom: 0;
    z-index: $z-index-modal;
    padding: 0;
  }
  
  &.with-overlay {
    background: rgba(0, 0, 0, 0.3);
    
    .loading-content {
      background: $card-background;
      padding: $spacing-lg;
      border-radius: $radius-lg;
      box-shadow: $shadow-lg;
    }
  }
}

.loading-content {
  @include flex-center;
  flex-direction: column;
  gap: $spacing-md;
}

.loading-spinner {
  position: relative;
  display: flex;
  align-items: center;
  justify-content: center;
  
  &.size-small {
    width: 60rpx;
    height: 60rpx;
  }
  
  &.size-medium {
    width: 80rpx;
    height: 80rpx;
  }
  
  &.size-large {
    width: 120rpx;
    height: 120rpx;
  }
}

.spinner-circle {
  position: absolute;
  width: 100%;
  height: 100%;
  border-radius: 50%;
  border: 4rpx solid $background-green;
  border-top-color: $primary-green;
  animation: spin 1s linear infinite;
}

.spinner-leaf {
  position: absolute;
  width: 12rpx;
  height: 12rpx;
  background: $primary-green;
  border-radius: 50%;
  opacity: 0;
  animation: leafPulse 1s ease-in-out infinite;
}

.loading-text {
  font-size: $font-size-body;
  color: $text-secondary;
  text-align: center;
}

@keyframes spin {
  from {
    transform: rotate(0deg);
  }
  to {
    transform: rotate(360deg);
  }
}

@keyframes leafPulse {
  0%, 100% {
    opacity: 0;
    transform: scale(0.8);
  }
  50% {
    opacity: 0.8;
    transform: scale(1.2);
  }
}
</style>
