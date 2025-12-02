<template>
  <view class="container">
    <PageHeader title="完成清理" subtitle="请上传清理后照片和工具归还照片" illustration="✅" />

    <view class="form-section">
      <!-- 清理后照片 -->
      <view class="form-item">
        <text class="label">清理后照片 *</text>
        <view class="photo-upload">
          <view v-if="cleanedPhotoUrl" class="photo-preview">
            <image :src="cleanedPhotoUrl" mode="aspectFill" class="preview-image" />
            <view class="remove-btn" @click="removeCleanedPhoto">
              <text>×</text>
            </view>
          </view>
          <view v-else class="upload-btn" @click="chooseCleanedPhoto">
            <text class="upload-icon">📷</text>
            <text>拍照/选择照片</text>
          </view>
        </view>
      </view>

      <!-- 工具归还照片 -->
      <view class="form-item">
        <text class="label">工具归还照片 *</text>
        <view class="photo-upload">
          <view v-if="toolReturnPhotoUrl" class="photo-preview">
            <image :src="toolReturnPhotoUrl" mode="aspectFill" class="preview-image" />
            <view class="remove-btn" @click="removeToolReturnPhoto">
              <text>×</text>
            </view>
          </view>
          <view v-else class="upload-btn" @click="chooseToolReturnPhoto">
            <text class="upload-icon">📷</text>
            <text>拍照/选择照片</text>
          </view>
        </view>
      </view>
    </view>

    <!-- 提交按钮 -->
    <view class="submit-section">
      <button class="submit-btn" :disabled="!canSubmit" @click="handleSubmit">
        {{ isSubmitting ? '提交中...' : '完成清理' }}
      </button>
    </view>
  </view>
</template>

<script>
import { completeCleaning } from '@/api/patrol'
import { useUserStore } from '@/store/user.js'
import { PageHeader } from '@/components/UI'

export default {
  components: {
    PageHeader
  },
  data() {
    return {
      pointId: null,
      cleanedPhotoUrl: '',
      toolReturnPhotoUrl: '',
      isSubmitting: false
    }
  },
  computed: {
    canSubmit() {
      return this.cleanedPhotoUrl && this.toolReturnPhotoUrl && !this.isSubmitting
    },
    userStore() {
      return useUserStore()
    }
  },
  onLoad(options) {
    if (options.pointId) {
      this.pointId = parseInt(options.pointId)
    } else {
      uni.showToast({
        title: '参数错误',
        icon: 'none'
      })
      setTimeout(() => {
        uni.navigateBack()
      }, 1500)
    }

    if (!this.userStore.isLoggedIn) {
      uni.showModal({
        title: '提示',
        content: '请先登录',
        showCancel: false,
        success: () => {
          uni.navigateBack()
        }
      })
    }
  },
  methods: {
    // 选择清理后照片
    chooseCleanedPhoto() {
      uni.chooseImage({
        count: 1,
        sizeType: ['compressed'],
        sourceType: ['camera', 'album'],
        success: (res) => {
          this.cleanedPhotoUrl = res.tempFilePaths[0]
          // TODO: 上传到腾讯云COS，获取真实URL
        },
        fail: () => {
          uni.showToast({
            title: '选择照片失败',
            icon: 'none'
          })
        }
      })
    },

    // 移除清理后照片
    removeCleanedPhoto() {
      this.cleanedPhotoUrl = ''
    },

    // 选择工具归还照片
    chooseToolReturnPhoto() {
      uni.chooseImage({
        count: 1,
        sizeType: ['compressed'],
        sourceType: ['camera', 'album'],
        success: (res) => {
          this.toolReturnPhotoUrl = res.tempFilePaths[0]
          // TODO: 上传到腾讯云COS，获取真实URL
        },
        fail: () => {
          uni.showToast({
            title: '选择照片失败',
            icon: 'none'
          })
        }
      })
    },

    // 移除工具归还照片
    removeToolReturnPhoto() {
      this.toolReturnPhotoUrl = ''
    },

    // 提交完成清理
    async handleSubmit() {
      if (!this.canSubmit) {
        return
      }

      this.isSubmitting = true
      uni.showLoading({
        title: '提交中...',
        mask: true
      })

      try {
        const result = await completeCleaning(
          this.pointId,
          this.cleanedPhotoUrl,
          this.toolReturnPhotoUrl
        )

        uni.hideLoading()
        uni.showToast({
          title: '清理完成！获得50积分',
          icon: 'success',
          duration: 2000
        })

        // 更新用户积分
        this.userStore.addPoints(50)

        // 延迟返回
        setTimeout(() => {
          uni.navigateBack()
        }, 2000)
      } catch (error) {
        uni.hideLoading()
        console.error('完成清理失败:', error)
        uni.showToast({
          title: error.message || '提交失败',
          icon: 'none'
        })
      } finally {
        this.isSubmitting = false
      }
    }
  }
}
</script>

<style lang="scss" scoped>
@use '@/styles/_variables.scss' as *;
@use '@/styles/_mixins.scss' as *;

.container {
  min-height: 100vh;
  background: $background-color;
  padding-bottom: calc($spacing-md + env(safe-area-inset-bottom));
}

.form-section {
  padding: $spacing-md;
}

.form-item {
  background: $card-background;
  border-radius: $radius-lg;
  padding: $padding-card;
  margin-bottom: $spacing-md;
  box-shadow: $shadow-card;

  .label {
    display: block;
    font-size: $font-size-lg;
    font-weight: $font-weight-bold;
    color: $text-primary;
    margin-bottom: $spacing-md;
  }

  .photo-upload {
    .upload-btn {
      width: 100%;
      height: 400rpx;
      border: 2rpx dashed $divider-color;
      border-radius: $radius-md;
      display: flex;
      flex-direction: column;
      align-items: center;
      justify-content: center;
      background: $background-color;
      color: $text-secondary;
      transition: all $transition-normal;

      &:active {
        background: $background-green;
        border-color: $primary-green;
      }

      .upload-icon {
        font-size: 80rpx;
        margin-bottom: $spacing-sm;
      }

      text {
        font-size: $font-size-body;
      }
    }

    .photo-preview {
      position: relative;
      width: 100%;
      height: 400rpx;
      border-radius: $radius-md;
      overflow: hidden;
      box-shadow: $shadow-sm;

      .preview-image {
        width: 100%;
        height: 100%;
      }

      .remove-btn {
        position: absolute;
        top: 16rpx;
        right: 16rpx;
        width: 60rpx;
        height: 60rpx;
        background: rgba(0, 0, 0, 0.6);
        border-radius: 50%;
        display: flex;
        align-items: center;
        justify-content: center;
        color: #ffffff;
        font-size: 40rpx;
        font-weight: bold;
      }
    }
  }
}

.submit-section {
  padding: $spacing-md;
  padding-bottom: calc($spacing-md + env(safe-area-inset-bottom));

  .submit-btn {
    width: 100%;
    background: $gradient-primary;
    color: #ffffff;
    border-radius: $radius-lg;
    padding: $padding-button-vertical;
    font-size: $font-size-lg;
    font-weight: $font-weight-bold;
    border: none;
    box-shadow: $shadow-green;
    transition: all $transition-normal;

    &:active {
      transform: scale(0.98);
      box-shadow: $shadow-sm;
    }

    &:disabled {
      background: $text-disabled;
      color: #ffffff;
      box-shadow: none;
    }
  }
}
</style>

