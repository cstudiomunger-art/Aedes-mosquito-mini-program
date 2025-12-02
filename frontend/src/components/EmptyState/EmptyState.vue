<template>
  <view class="empty-state">
    <!-- 8.2 空状态插图 -->
    <view class="empty-illustration">
      <text class="illustration-emoji">{{ illustration }}</text>
      <view class="illustration-decoration">
        <view class="decoration-circle"></view>
        <view class="decoration-dots">
          <view class="dot"></view>
          <view class="dot"></view>
          <view class="dot"></view>
        </view>
      </view>
    </view>
    
    <view class="empty-content">
      <text class="empty-title">{{ title }}</text>
      <text class="empty-description" v-if="description">{{ description }}</text>
    </view>
    
    <view class="empty-action" v-if="buttonText">
      <button class="action-button" @click="handleAction">
        {{ buttonText }}
      </button>
    </view>
  </view>
</template>

<script>
export default {
  name: 'EmptyState',
  props: {
    // 插图 (emoji或图标)
    illustration: {
      type: String,
      default: '📭'
    },
    // 标题
    title: {
      type: String,
      default: '暂无数据'
    },
    // 描述文字
    description: {
      type: String,
      default: ''
    },
    // 按钮文字
    buttonText: {
      type: String,
      default: ''
    }
  },
  methods: {
    handleAction() {
      this.$emit('action');
    }
  }
};
</script>

<style lang="scss" scoped>
@use '@/styles/_variables.scss' as *;
@use '@/styles/_mixins.scss' as *;

.empty-state {
  @include flex-center;
  flex-direction: column;
  padding: $spacing-xxl $spacing-lg;
  min-height: 400rpx;
}

.empty-illustration {
  position: relative;
  width: 240rpx;
  height: 240rpx;
  @include flex-center;
  margin-bottom: $spacing-lg;
  
  .illustration-emoji {
    font-size: 160rpx;
    opacity: 0.6;
    position: relative;
    z-index: 2;
    animation: bounce 2s ease-in-out infinite;
  }
  
  .illustration-decoration {
    position: absolute;
    top: 0;
    left: 0;
    right: 0;
    bottom: 0;
    z-index: 1;
    
    .decoration-circle {
      position: absolute;
      top: 50%;
      left: 50%;
      transform: translate(-50%, -50%);
      width: 200rpx;
      height: 200rpx;
      border-radius: 50%;
      background: radial-gradient(circle, rgba(124, 179, 66, 0.1) 0%, transparent 70%);
      animation: pulse 2s ease-in-out infinite;
    }
    
    .decoration-dots {
      position: absolute;
      top: 0;
      left: 0;
      right: 0;
      bottom: 0;
      
      .dot {
        position: absolute;
        width: 12rpx;
        height: 12rpx;
        border-radius: 50%;
        background: $primary-green;
        opacity: 0.3;
        
        &:nth-child(1) {
          top: 20rpx;
          right: 40rpx;
          animation: float 3s ease-in-out infinite;
        }
        
        &:nth-child(2) {
          bottom: 40rpx;
          left: 30rpx;
          animation: float 3s ease-in-out infinite 1s;
        }
        
        &:nth-child(3) {
          top: 60rpx;
          left: 20rpx;
          animation: float 3s ease-in-out infinite 2s;
        }
      }
    }
  }
}

.empty-content {
  @include flex-center;
  flex-direction: column;
  gap: $spacing-xs;
  margin-bottom: $spacing-lg;
  
  .empty-title {
    font-size: $font-size-h3;
    font-weight: $font-weight-medium;
    color: $text-primary;
    text-align: center;
  }
  
  .empty-description {
    font-size: $font-size-body;
    color: $text-secondary;
    text-align: center;
    line-height: 1.6;
    max-width: 500rpx;
  }
}

.empty-action {
  .action-button {
    background: $gradient-primary;
    color: #FFFFFF;
    border-radius: $radius-lg;
    padding: 24rpx 48rpx;
    font-size: $font-size-body;
    font-weight: $font-weight-medium;
    border: none;
    box-shadow: $shadow-sm;
    
    &::after {
      border: none;
    }
    
    &:active {
      transform: scale(0.96);
      box-shadow: none;
    }
  }
}

@keyframes bounce {
  0%, 100% {
    transform: translateY(0);
  }
  50% {
    transform: translateY(-10rpx);
  }
}

@keyframes pulse {
  0%, 100% {
    transform: translate(-50%, -50%) scale(1);
    opacity: 0.3;
  }
  50% {
    transform: translate(-50%, -50%) scale(1.1);
    opacity: 0.5;
  }
}

@keyframes float {
  0%, 100% {
    transform: translateY(0);
  }
  50% {
    transform: translateY(-15rpx);
  }
}
</style>
