<template>
  <view class="info-card" @click="handleClick">
    <view class="card-header" v-if="title || icon || $slots.header">
      <slot name="header">
        <image v-if="icon" class="card-icon" :src="icon" mode="aspectFit" />
        <text v-if="title" class="card-title">{{ title }}</text>
      </slot>
    </view>
    <view class="card-content" v-if="$slots.default">
      <slot></slot>
    </view>
  </view>
</template>

<script>
export default {
  name: 'InfoCard',
  props: {
    // 卡片标题
    title: {
      type: String,
      default: ''
    },
    // 图标路径
    icon: {
      type: String,
      default: ''
    }
  },
  methods: {
    handleClick(event) {
      this.$emit('click', event);
    }
  }
};
</script>

<style lang="scss" scoped>
@use '@/styles/_variables.scss' as *;
@use '@/styles/_mixins.scss' as *;

.info-card {
  @include card;
  
  .card-header {
    @include flex-start;
    margin-bottom: $spacing-sm;
    
    .card-icon {
      width: 80rpx;
      height: 80rpx;
      margin-right: $spacing-sm;
      flex-shrink: 0;
    }
    
    .card-title {
      @include heading(h3);
    }
  }
  
  .card-content {
    font-size: $font-size-body;
    color: $text-secondary;
    line-height: $line-height-normal;
  }
}
</style>
