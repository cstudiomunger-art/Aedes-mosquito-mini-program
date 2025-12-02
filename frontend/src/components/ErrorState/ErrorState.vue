<template>
  <view class="error-state">
    <view class="error-icon">{{ errorIcon }}</view>
    <text class="error-title">{{ title }}</text>
    <text class="error-message">{{ message }}</text>
    
    <slot name="extra"></slot>
    
    <Button 
      v-if="showRetry"
      type="primary" 
      class="retry-button"
      @click="handleRetry"
    >
      {{ retryText }}
    </Button>
    
    <slot></slot>
  </view>
</template>

<script>
import Button from '../Button';

export default {
  name: 'ErrorState',
  components: {
    Button
  },
  props: {
    title: {
      type: String,
      default: '出错了'
    },
    message: {
      type: String,
      default: '抱歉，页面加载失败，请稍后重试'
    },
    icon: {
      type: String,
      default: '⚠️'
    },
    showRetry: {
      type: Boolean,
      default: true
    },
    retryText: {
      type: String,
      default: '重试'
    }
  },
  computed: {
    errorIcon() {
      return this.icon;
    }
  },
  methods: {
    handleRetry() {
      this.$emit('retry');
    }
  }
};
</script>

<style lang="scss" scoped>
@use '@/styles/_variables.scss' as *;

.error-state {
  display: flex;
  flex-direction: column;
  align-items: center;
  justify-content: center;
  padding: $spacing-xxl $spacing-lg;
  min-height: 400rpx;
  
  .error-icon {
    font-size: 120rpx;
    margin-bottom: $spacing-lg;
    animation: error-bounce 0.6s ease-out;
  }
  
  .error-title {
    font-size: $font-size-h3;
    font-weight: $font-weight-bold;
    color: $text-primary;
    margin-bottom: $spacing-sm;
    text-align: center;
  }
  
  .error-message {
    font-size: $font-size-body;
    color: $text-secondary;
    text-align: center;
    line-height: $line-height-normal;
    margin-bottom: $spacing-lg;
    max-width: 500rpx;
  }
  
  .retry-button {
    margin-top: $spacing-md;
    min-width: 200rpx;
  }
}

@keyframes error-bounce {
  0% {
    transform: scale(0) rotate(0deg);
    opacity: 0;
  }
  50% {
    transform: scale(1.1) rotate(10deg);
  }
  100% {
    transform: scale(1) rotate(0deg);
    opacity: 1;
  }
}
</style>
