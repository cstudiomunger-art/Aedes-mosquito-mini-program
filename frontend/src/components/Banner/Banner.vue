<template>
  <view class="banner-container">
    <swiper 
      class="banner-swiper" 
      :indicator-dots="indicatorDots"
      :autoplay="autoplay"
      :interval="interval"
      :duration="duration"
      :circular="circular"
      indicator-color="rgba(255, 255, 255, 0.5)"
      indicator-active-color="#FFFFFF"
    >
      <swiper-item v-for="(item, index) in banners" :key="index">
        <view class="banner-item" :style="{ background: item.gradient }" @click="handleBannerClick(item)">
          <view class="banner-content">
            <view class="banner-text">
              <text class="banner-title">{{ item.title }}</text>
              <text class="banner-subtitle">{{ item.subtitle }}</text>
            </view>
            <view class="banner-illustration">
              <view class="illustration-svg" v-html="item.illustration"></view>
            </view>
          </view>
          <!-- Decorative elements -->
          <view class="decorative-circle circle-1"></view>
          <view class="decorative-circle circle-2"></view>
          <view class="decorative-leaf leaf-1">🍃</view>
          <view class="decorative-leaf leaf-2">🌿</view>
        </view>
      </swiper-item>
    </swiper>
  </view>
</template>

<script>
export default {
  name: 'Banner',
  props: {
    banners: {
      type: Array,
      default: () => []
    },
    indicatorDots: {
      type: Boolean,
      default: true
    },
    autoplay: {
      type: Boolean,
      default: true
    },
    interval: {
      type: Number,
      default: 5000
    },
    duration: {
      type: Number,
      default: 500
    },
    circular: {
      type: Boolean,
      default: true
    }
  },
  methods: {
    handleBannerClick(item) {
      this.$emit('click', item);
      if (item.url) {
        uni.navigateTo({
          url: item.url
        });
      }
    }
  }
};
</script>

<style lang="scss" scoped>
@use '@/styles/_variables.scss' as *;

.banner-container {
  width: 100%;
  margin-bottom: $spacing-md;
}

.banner-swiper {
  width: 100%;
  height: 360rpx;
  border-radius: $radius-xl;
  overflow: hidden;
}

.banner-item {
  width: 100%;
  height: 100%;
  position: relative;
  overflow: hidden;
  padding: $spacing-lg;
  display: flex;
  align-items: center;
}

.banner-content {
  width: 100%;
  display: flex;
  justify-content: space-between;
  align-items: center;
  position: relative;
  z-index: 2;
}

.banner-text {
  flex: 1;
  display: flex;
  flex-direction: column;
  gap: $spacing-xs;
  
  .banner-title {
    font-size: 44rpx;
    font-weight: $font-weight-bold;
    color: #FFFFFF;
    line-height: 1.3;
    text-shadow: 0 2rpx 8rpx rgba(0, 0, 0, 0.1);
  }
  
  .banner-subtitle {
    font-size: $font-size-body;
    color: rgba(255, 255, 255, 0.95);
    line-height: 1.5;
  }
}

.banner-illustration {
  width: 200rpx;
  height: 200rpx;
  display: flex;
  align-items: center;
  justify-content: center;
  
  .illustration-svg {
    width: 100%;
    height: 100%;
    font-size: 160rpx;
    display: flex;
    align-items: center;
    justify-content: center;
  }
}

// Decorative elements
.decorative-circle {
  position: absolute;
  border-radius: 50%;
  background: radial-gradient(circle, rgba(255, 255, 255, 0.15) 0%, transparent 70%);
  z-index: 1;
  
  &.circle-1 {
    width: 300rpx;
    height: 300rpx;
    top: -100rpx;
    right: -50rpx;
  }
  
  &.circle-2 {
    width: 200rpx;
    height: 200rpx;
    bottom: -50rpx;
    left: -30rpx;
  }
}

.decorative-leaf {
  position: absolute;
  font-size: 60rpx;
  opacity: 0.3;
  z-index: 1;
  animation: float 3s ease-in-out infinite;
  
  &.leaf-1 {
    top: 40rpx;
    right: 100rpx;
    animation-delay: 0s;
  }
  
  &.leaf-2 {
    bottom: 60rpx;
    left: 80rpx;
    animation-delay: 1.5s;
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
</style>
