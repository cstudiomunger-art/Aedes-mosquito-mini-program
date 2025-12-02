<template>
  <view v-if="visible" class="toast-container" :class="containerClass">
    <view class="toast" :class="toastClass">
      <view class="toast-icon">{{ iconText }}</view>
      <text class="toast-message">{{ message }}</text>
    </view>
  </view>
</template>

<script>
export default {
  name: 'Toast',
  props: {
    type: {
      type: String,
      default: 'info',
      validator: (value) => ['success', 'error', 'info'].includes(value)
    },
    message: {
      type: String,
      default: ''
    },
    duration: {
      type: Number,
      default: 2000
    }
  },
  data() {
    return {
      visible: false
    };
  },
  computed: {
    containerClass() {
      return `toast-container-${this.type}`;
    },
    toastClass() {
      return `toast-${this.type}`;
    },
    iconText() {
      const icons = {
        success: '✓',
        error: '✕',
        info: 'ℹ'
      };
      return icons[this.type] || icons.info;
    }
  },
  methods: {
    show() {
      this.visible = true;
      if (this.duration > 0) {
        setTimeout(() => {
          this.hide();
        }, this.duration);
      }
    },
    hide() {
      this.visible = false;
    }
  }
};
</script>

<style lang="scss" scoped>
@use '@/styles/_variables.scss' as *;

.toast-container {
  position: fixed;
  top: 50%;
  left: 50%;
  transform: translate(-50%, -50%);
  z-index: $z-index-tooltip;
  pointer-events: none;
  
  .toast {
    display: flex;
    align-items: center;
    gap: $spacing-sm;
    padding: $spacing-md $spacing-lg;
    border-radius: $radius-lg;
    box-shadow: $shadow-lg;
    min-width: 300rpx;
    max-width: 500rpx;
    animation: toast-fade-in $transition-normal ease-out;
    
    .toast-icon {
      font-size: 40rpx;
      font-weight: $font-weight-bold;
      flex-shrink: 0;
    }
    
    .toast-message {
      font-size: $font-size-body;
      line-height: $line-height-normal;
      word-break: break-word;
    }
  }
  
  // 成功样式
  &.toast-container-success .toast-success {
    background: $success-color;
    color: #FFFFFF;
  }
  
  // 错误样式
  &.toast-container-error .toast-error {
    background: $error-color;
    color: #FFFFFF;
  }
  
  // 信息样式
  &.toast-container-info .toast-info {
    background: $info-color;
    color: #FFFFFF;
  }
}

@keyframes toast-fade-in {
  from {
    opacity: 0;
    transform: scale(0.8);
  }
  to {
    opacity: 1;
    transform: scale(1);
  }
}
</style>
