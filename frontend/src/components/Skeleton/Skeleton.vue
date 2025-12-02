<template>
  <view class="skeleton-container">
    <!-- 列表项骨架屏 -->
    <view 
      v-for="n in count" 
      :key="n" 
      class="skeleton-item"
      :class="{ 'with-image': showImage }"
    >
      <!-- 图片骨架 -->
      <view v-if="showImage" class="skeleton-image skeleton-animated"></view>
      
      <!-- 内容骨架 -->
      <view class="skeleton-content">
        <!-- 标题骨架 -->
        <view class="skeleton-title skeleton-animated"></view>
        
        <!-- 描述骨架 -->
        <view v-if="showDescription" class="skeleton-description">
          <view class="skeleton-line skeleton-animated"></view>
          <view class="skeleton-line skeleton-line-short skeleton-animated"></view>
        </view>
        
        <!-- 底部信息骨架 -->
        <view v-if="showFooter" class="skeleton-footer">
          <view class="skeleton-badge skeleton-animated"></view>
          <view class="skeleton-time skeleton-animated"></view>
        </view>
      </view>
    </view>
  </view>
</template>

<script>
export default {
  name: 'Skeleton',
  props: {
    // 骨架屏数量
    count: {
      type: Number,
      default: 3
    },
    // 是否显示图片骨架
    showImage: {
      type: Boolean,
      default: true
    },
    // 是否显示描述骨架
    showDescription: {
      type: Boolean,
      default: true
    },
    // 是否显示底部信息骨架
    showFooter: {
      type: Boolean,
      default: true
    }
  }
}
</script>

<style lang="scss" scoped>
@use '@/styles/_variables.scss' as *;
@use '@/styles/_mixins.scss' as *;

.skeleton-container {
  padding: $spacing-md;
}

.skeleton-item {
  display: flex;
  padding: $spacing-md;
  border-radius: $radius-lg;
  margin-bottom: $spacing-md;
  background: $card-background;
  box-shadow: $shadow-card;
  
  &:last-child {
    margin-bottom: 0;
  }
  
  &.with-image {
    .skeleton-content {
      flex: 1;
    }
  }
}

.skeleton-image {
  width: 160rpx;
  height: 160rpx;
  border-radius: $radius-md;
  margin-right: $spacing-md;
  background: $background-color;
  flex-shrink: 0;
}

.skeleton-content {
  display: flex;
  flex-direction: column;
  gap: $spacing-sm;
  width: 100%;
}

.skeleton-title {
  width: 60%;
  height: 32rpx;
  border-radius: $radius-sm;
  background: $background-color;
}

.skeleton-description {
  display: flex;
  flex-direction: column;
  gap: $spacing-xs;
  
  .skeleton-line {
    width: 100%;
    height: 24rpx;
    border-radius: $radius-sm;
    background: $background-color;
    
    &.skeleton-line-short {
      width: 70%;
    }
  }
}

.skeleton-footer {
  display: flex;
  align-items: center;
  gap: $spacing-sm;
  margin-top: $spacing-xs;
  
  .skeleton-badge {
    width: 120rpx;
    height: 40rpx;
    border-radius: $radius-md;
    background: $background-color;
  }
  
  .skeleton-time {
    width: 160rpx;
    height: 24rpx;
    border-radius: $radius-sm;
    background: $background-color;
  }
}

/* 骨架屏动画 */
.skeleton-animated {
  position: relative;
  overflow: hidden;
  
  &::after {
    content: '';
    position: absolute;
    top: 0;
    left: 0;
    right: 0;
    bottom: 0;
    background: linear-gradient(
      90deg,
      transparent 0%,
      rgba(255, 255, 255, 0.6) 50%,
      transparent 100%
    );
    animation: skeleton-loading 1.5s ease-in-out infinite;
  }
}

@keyframes skeleton-loading {
  0% {
    transform: translateX(-100%);
  }
  100% {
    transform: translateX(100%);
  }
}
</style>
