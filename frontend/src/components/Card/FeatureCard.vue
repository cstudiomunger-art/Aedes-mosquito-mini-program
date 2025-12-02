<template>
  <view class="feature-card" @click="handleClick">
    <view class="feature-icon-wrapper" v-if="icon || $slots.icon">
      <slot name="icon">
        <image v-if="icon" class="feature-icon" :src="icon" mode="aspectFit" />
      </slot>
    </view>
    <view class="feature-title" v-if="title">{{ title }}</view>
    <view class="feature-desc" v-if="description">{{ description }}</view>
    <view class="feature-content" v-if="$slots.default">
      <slot></slot>
    </view>
  </view>
</template>

<script>
export default {
  name: 'FeatureCard',
  props: {
    // 功能标题
    title: {
      type: String,
      default: ''
    },
    // 功能描述
    description: {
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

.feature-card {
  @include gradient-card;
  text-align: center;
  
  .feature-icon-wrapper {
    @include flex-center;
    margin-bottom: $spacing-sm;
    
    .feature-icon {
      width: 120rpx;
      height: 120rpx;
    }
  }
  
  .feature-title {
    @include heading(h3);
    margin-bottom: $spacing-xs;
  }
  
  .feature-desc {
    font-size: $font-size-small;
    color: $text-secondary;
    line-height: $line-height-normal;
  }
  
  .feature-content {
    margin-top: $spacing-sm;
  }
}
</style>
