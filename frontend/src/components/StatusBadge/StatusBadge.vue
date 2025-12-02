<template>
  <view 
    class="status-badge" 
    :class="`status-badge--${type}`"
  >
    <slot>{{ text }}</slot>
  </view>
</template>

<script>
export default {
  name: 'StatusBadge',
  props: {
    // 状态类型: success(成功) | warning(警告) | info(信息) | pending(待处理)
    type: {
      type: String,
      default: 'info',
      validator: (value) => ['success', 'warning', 'info', 'pending'].includes(value)
    },
    // 显示文本
    text: {
      type: String,
      default: ''
    }
  }
};
</script>

<style lang="scss" scoped>
@use '@/styles/_variables.scss' as *;
@use '@/styles/_mixins.scss' as *;

.status-badge {
  display: inline-block;
  padding: 8rpx 16rpx;
  border-radius: $radius-md;
  font-size: $font-size-mini;
  font-weight: $font-weight-medium;
  line-height: 1;
  
  // 成功状态
  &--success {
    @include status-badge($badge-success-bg, $badge-success-text);
  }
  
  // 警告状态
  &--warning {
    @include status-badge($badge-warning-bg, $badge-warning-text);
  }
  
  // 信息状态
  &--info {
    @include status-badge($badge-info-bg, $badge-info-text);
  }
  
  // 待处理状态
  &--pending {
    @include status-badge($badge-pending-bg, $badge-pending-text);
  }
}
</style>
