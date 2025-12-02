<template>
  <view class="optimized-image" :style="containerStyle">
    <image
      v-if="!error"
      :src="currentSrc"
      :mode="mode"
      :lazy-load="lazyLoad"
      :class="imageClass"
      :style="imageStyle"
      @load="handleLoad"
      @error="handleError"
      class="image"
    />
    <view v-if="loading && showLoading" class="loading-placeholder">
      <view class="loading-spinner"></view>
    </view>
    <view v-if="error && showError" class="error-placeholder">
      <text class="error-icon">📷</text>
      <text class="error-text">加载失败</text>
    </view>
  </view>
</template>

<script>
import { compressImage, shouldCompressImage } from '@/utils/performance';

export default {
  name: 'OptimizedImage',
  props: {
    // 图片源
    src: {
      type: String,
      required: true
    },
    // 占位图
    placeholder: {
      type: String,
      default: ''
    },
    // 图片模式
    mode: {
      type: String,
      default: 'aspectFill'
    },
    // 宽度
    width: {
      type: [String, Number],
      default: '100%'
    },
    // 高度
    height: {
      type: [String, Number],
      default: 'auto'
    },
    // 是否懒加载
    lazyLoad: {
      type: Boolean,
      default: true
    },
    // 是否自动压缩
    autoCompress: {
      type: Boolean,
      default: false
    },
    // 压缩质量
    quality: {
      type: Number,
      default: 75
    },
    // 是否显示加载状态
    showLoading: {
      type: Boolean,
      default: true
    },
    // 是否显示错误状态
    showError: {
      type: Boolean,
      default: true
    },
    // 圆角
    borderRadius: {
      type: [String, Number],
      default: 0
    }
  },
  data() {
    return {
      currentSrc: this.placeholder || this.src,
      loading: true,
      error: false
    };
  },
  computed: {
    containerStyle() {
      return {
        width: typeof this.width === 'number' ? `${this.width}rpx` : this.width,
        height: typeof this.height === 'number' ? `${this.height}rpx` : this.height
      };
    },
    imageStyle() {
      return {
        borderRadius: typeof this.borderRadius === 'number' ? `${this.borderRadius}rpx` : this.borderRadius
      };
    },
    imageClass() {
      return {
        'image-loaded': !this.loading && !this.error,
        'image-loading': this.loading
      };
    }
  },
  watch: {
    src: {
      immediate: true,
      handler(newSrc) {
        if (newSrc) {
          this.loadImage(newSrc);
        }
      }
    }
  },
  methods: {
    async loadImage(src) {
      this.loading = true;
      this.error = false;
      
      try {
        let imageSrc = src;
        
        // 如果启用自动压缩且是本地图片
        if (this.autoCompress && src.startsWith('file://')) {
          const needCompress = await shouldCompressImage(src);
          if (needCompress) {
            imageSrc = await compressImage(src, this.quality);
          }
        }
        
        this.currentSrc = imageSrc;
      } catch (e) {
        console.error('图片加载失败:', e);
        this.error = true;
        this.loading = false;
      }
    },
    handleLoad() {
      this.loading = false;
      this.error = false;
      this.$emit('load');
    },
    handleError(e) {
      this.loading = false;
      this.error = true;
      this.$emit('error', e);
    }
  }
};
</script>

<style lang="scss" scoped>
@use '@/styles/_variables.scss' as *;

.optimized-image {
  position: relative;
  overflow: hidden;
  background: $background-color;
  
  .image {
    width: 100%;
    height: 100%;
    opacity: 0;
    transition: opacity 0.3s ease;
    
    &.image-loaded {
      opacity: 1;
    }
    
    &.image-loading {
      opacity: 0;
    }
  }
  
  .loading-placeholder {
    position: absolute;
    top: 0;
    left: 0;
    right: 0;
    bottom: 0;
    display: flex;
    align-items: center;
    justify-content: center;
    background: $background-color;
    
    .loading-spinner {
      width: 40rpx;
      height: 40rpx;
      border: 4rpx solid $background-green;
      border-top-color: $primary-green;
      border-radius: 50%;
      animation: spin 1s linear infinite;
    }
  }
  
  .error-placeholder {
    position: absolute;
    top: 0;
    left: 0;
    right: 0;
    bottom: 0;
    display: flex;
    flex-direction: column;
    align-items: center;
    justify-content: center;
    background: $background-color;
    gap: $spacing-xs;
    
    .error-icon {
      font-size: 48rpx;
      opacity: 0.3;
    }
    
    .error-text {
      font-size: $font-size-mini;
      color: $text-disabled;
    }
  }
}

@keyframes spin {
  from {
    transform: rotate(0deg);
  }
  to {
    transform: rotate(360deg);
  }
}
</style>
