<template>
  <view class="container">
    <PageHeader title="上报孳生地" illustration="📷" />

    <view class="form-section">
      <!-- 照片上传 -->
      <view class="form-item">
        <text class="label">现场照片</text>
        <view class="photo-upload">
          <view v-if="photoUrl" class="photo-preview">
            <image :src="photoUrl" mode="aspectFill" class="photo" />
            <view class="photo-remove" @click="removePhoto">×</view>
          </view>
          <view v-else class="photo-placeholder" @click="choosePhoto">
            <text class="photo-icon">📷</text>
            <text class="photo-text">点击拍照</text>
          </view>
        </view>
      </view>

      <!-- 地址选择 -->
      <view class="form-item">
        <text class="label">位置信息</text>
        <view class="address-section">
          <view class="address-display" @click="chooseLocation">
            <text class="address-text">{{ addressText || '点击选择位置' }}</text>
            <text class="address-icon">📍</text>
          </view>
          <view class="location-info">
            <text class="location-text">经纬度: {{ latitude }}, {{ longitude }}</text>
          </view>
        </view>
      </view>

      <!-- 详细描述 -->
      <view class="form-item">
        <text class="label">详细说明</text>
        <textarea
          v-model="description"
          class="description-input"
          placeholder="请描述孳生地的具体情况，如：积水位置、面积、可能的原因等"
          maxlength="500"
        />
        <text class="char-count">{{ description.length }}/500</text>
      </view>
    </view>

    <!-- 地图显示其他孳生地 -->
    <view class="map-section">
      <view class="section-header">
        <text class="section-title">附近孳生地分布</text>
        <text class="section-tip">拖动地图可选择位置</text>
      </view>
      <view class="map-container">
        <map
          id="reportMap"
          :latitude="latitude"
          :longitude="longitude"
          :markers="allMarkers"
          class="map"
          :show-location="true"
          :enable-scroll="true"
          :enable-zoom="true"
          @tap="handleMapTap"
          @regionchange="handleRegionChange"
          @updated="handleMapUpdated"
        />
        <!-- 地图中心固定标记点（红色图钉） -->
        <view class="map-center-marker">
          <view class="marker-pin"></view>
        </view>
        <view v-if="isMapDragging" class="map-dragging-tip">
          <text>正在选择位置...</text>
        </view>
      </view>
    </view>

    <!-- 最近工具投放点 -->
    <view v-if="nearestToolPoint" class="tool-point-section">
      <view class="section-header">
        <text class="section-title">最近工具投放点</text>
      </view>
      <view class="tool-point-card">
        <text class="tool-point-name">{{ nearestToolPoint.name }}</text>
        <text class="tool-point-address">{{ nearestToolPoint.address }}</text>
        <text class="tool-point-distance">距离您约 {{ nearestToolPoint.distance }} 米</text>
      </view>
    </view>

    <!-- 提交按钮 -->
    <view class="submit-section">
      <button class="submit-btn" :disabled="!canSubmit" @click="handleSubmit">
        {{ isSubmitting ? '提交中...' : '提交上报' }}
      </button>
    </view>
  </view>
</template>

<script>
import { reportPoint, getNearbyPoints, getNearestToolPoint } from '@/api/patrol'
import { useUserStore } from '@/store/user.js'
import { PageHeader } from '@/components/UI'

export default {
  components: {
    PageHeader
  },
  data() {
    return {
      photoUrl: '',
      latitude: 0,
      longitude: 0,
      addressText: '',
      description: '',
      mapMarkers: [],
      nearestToolPoint: null,
      isSubmitting: false,
      isMapDragging: false,
      mapCenterLat: 0,
      mapCenterLng: 0
    }
  },
  computed: {
    canSubmit() {
      return this.photoUrl && this.latitude && this.longitude && !this.isSubmitting
    },
    // 所有标记点（包括当前选择位置和其他孳生地）
    allMarkers() {
      const markers = []
      
      // 添加当前选择位置的标记（不显示marker，只显示callout）
      if (this.latitude && this.longitude) {
        markers.push({
          id: 'current-location',
          latitude: this.latitude,
          longitude: this.longitude,
          title: '选择的位置',
          // 不显示marker图标，只显示标签
          width: 0,
          height: 0,
          anchor: { x: 0.5, y: 0.5 },
          zIndex: 999,
          alpha: 0,
          callout: {
            content: '📍 当前位置',
            color: '#333333',
            fontSize: 13,
            borderRadius: 8,
            bgColor: '#ffffff',
            padding: 10,
            display: 'ALWAYS',
            borderWidth: 0,
            borderColor: 'transparent',
            boxShadow: '0 2rpx 8rpx rgba(0, 0, 0, 0.15)',
            textAlign: 'center'
          }
        })
      }
      
      // 添加其他孳生地标记
      markers.push(...this.mapMarkers)
      
      return markers
    },
    userStore() {
      return useUserStore()
    }
  },
  onLoad() {
    // 检查登录状态
    if (!this.userStore.isLoggedIn) {
      uni.showModal({
        title: '提示',
        content: '请先登录后再上报孳生地',
        showCancel: false,
        success: () => {
          uni.navigateBack()
        }
      })
      return
    }
    
    this.loadLocation()
  },
  methods: {
    // 加载位置信息
    loadLocation() {
      uni.getLocation({
        type: 'gcj02',
        success: (res) => {
          this.latitude = res.latitude
          this.longitude = res.longitude
          this.mapCenterLat = res.latitude
          this.mapCenterLng = res.longitude
          this.reverseGeocode(res.latitude, res.longitude)
          this.loadNearbyPoints()
          this.loadNearestToolPoint()
        },
        fail: () => {
          uni.showToast({
            title: '获取位置失败',
            icon: 'none'
          })
        }
      })
    },

    // 逆地理编码：将经纬度转换为地址
    reverseGeocode(lat, lng) {
      // 使用 uni.getLocation 的逆地理编码功能
      uni.request({
        url: `https://apis.map.qq.com/ws/geocoder/v1/?location=${lat},${lng}&key=OB4BZ-D4W3U-B7VVO-4PJWW-6TKDJ-WPB77&get_poi=1`,
        success: (res) => {
          if (res.data && res.data.status === 0 && res.data.result) {
            const result = res.data.result
            this.addressText = result.address || result.formatted_addresses?.recommend || `${lat.toFixed(6)}, ${lng.toFixed(6)}`
          } else {
            this.addressText = `${lat.toFixed(6)}, ${lng.toFixed(6)}`
          }
        },
        fail: () => {
          // 如果API调用失败，使用坐标作为地址
          this.addressText = `${lat.toFixed(6)}, ${lng.toFixed(6)}`
        }
      })
    },

    // 选择位置
    chooseLocation() {
      uni.chooseLocation({
        success: (res) => {
          this.latitude = res.latitude
          this.longitude = res.longitude
          this.mapCenterLat = res.latitude
          this.mapCenterLng = res.longitude
          this.addressText = res.address || res.name
          this.reverseGeocode(res.latitude, res.longitude)
          this.loadNearbyPoints()
          this.loadNearestToolPoint()
        },
        fail: () => {
          uni.showToast({
            title: '选择位置失败',
            icon: 'none'
          })
        }
      })
    },

    // 选择照片
    choosePhoto() {
      uni.chooseImage({
        count: 1,
        sizeType: ['compressed'],
        sourceType: ['camera', 'album'],
        success: (res) => {
          this.photoUrl = res.tempFilePaths[0]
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

    // 移除照片
    removePhoto() {
      this.photoUrl = ''
    },

    // 加载附近孳生地
    async loadNearbyPoints() {
      try {
        const points = await getNearbyPoints(this.latitude, this.longitude, 2000)
        this.mapMarkers = points.map(point => ({
          id: `point-${point.id}`,
          latitude: point.latitude,
          longitude: point.longitude,
          title: point.description || '孳生地',
          // 使用默认marker，不指定iconPath（微信小程序会显示为蓝色标记）
          width: 28,
          height: 28,
          alpha: 0.9,
          callout: {
            content: point.description || '孳生地',
            color: '#333333',
            fontSize: 12,
            borderRadius: 6,
            bgColor: '#ffffff',
            padding: 8,
            display: 'BYCLICK',
            boxShadow: '0 2rpx 6rpx rgba(0, 0, 0, 0.1)'
          }
        }))
      } catch (error) {
        console.error('加载附近孳生地失败:', error)
      }
    },

    // 加载最近工具投放点
    async loadNearestToolPoint() {
      try {
        const point = await getNearestToolPoint(this.latitude, this.longitude, 5000)
        if (point) {
          this.nearestToolPoint = point
        } else {
          // 如果没有找到工具投放点，不显示
          this.nearestToolPoint = null
        }
      } catch (error) {
        // 如果是404错误，说明接口不存在或后端未重启，静默处理
        if (error.message && error.message.includes('404')) {
          console.log('工具投放点接口暂不可用（后端可能需要重启）')
        } else {
          console.error('加载工具投放点失败:', error)
        }
        // 如果加载失败，不显示工具投放点
        this.nearestToolPoint = null
      }
    },

    // 地图区域变化（拖动）
    handleRegionChange(e) {
      if (e.type === 'begin') {
        // 开始拖动
        this.isMapDragging = true
      } else if (e.type === 'end') {
        // 拖动结束，延迟获取地图中心点（确保地图已更新）
        this.isMapDragging = false
        // 使用稍长的延迟，确保地图渲染完成
        setTimeout(() => {
          this.getMapCenterLocation()
        }, 500)
      }
    },

    // 地图更新完成
    handleMapUpdated() {
      // 地图更新后，如果刚结束拖动，获取中心点
      if (!this.isMapDragging) {
        setTimeout(() => {
          this.getMapCenterLocation()
        }, 300)
      }
    },

    // 获取地图中心点位置
    getMapCenterLocation() {
      const mapCtx = uni.createMapContext('reportMap', this)
      mapCtx.getCenterLocation({
        success: (res) => {
          if (res.latitude && res.longitude) {
            // 只有当位置有明显变化时才更新（避免频繁更新）
            const latDiff = Math.abs(res.latitude - this.latitude)
            const lngDiff = Math.abs(res.longitude - this.longitude)
            // 如果变化超过0.0001度（约11米），才更新
            if (latDiff > 0.0001 || lngDiff > 0.0001) {
              this.updateLocationFromMap(res.latitude, res.longitude)
            }
          }
        },
        fail: () => {
          console.warn('获取地图中心点失败')
        }
      })
    },

    // 从地图更新位置信息
    updateLocationFromMap(lat, lng) {
      this.latitude = lat
      this.longitude = lng
      this.reverseGeocode(lat, lng)
      this.loadNearbyPoints()
      this.loadNearestToolPoint()
    },

    // 地图点击
    handleMapTap(e) {
      if (e.detail && e.detail.latitude && e.detail.longitude) {
        this.updateLocationFromMap(e.detail.latitude, e.detail.longitude)
      }
    },

    // 提交上报
    async handleSubmit() {
      if (!this.canSubmit) {
        return
      }

      this.isSubmitting = true
      uni.showLoading({
        title: '提交中...'
      })

      try {
        const result = await reportPoint({
          latitude: this.latitude,
          longitude: this.longitude,
          description: this.description,
          photoUrl: this.photoUrl,
          address: this.addressText
        })

        uni.hideLoading()
        uni.showToast({
          title: `上报成功，获得${result.pointsEarned}积分！`,
          icon: 'success',
          duration: 2000
        })

        // 更新用户积分
        this.userStore.addPoints(result.pointsEarned)

        // 延迟返回上一页
        setTimeout(() => {
          uni.navigateBack()
        }, 2000)
      } catch (error) {
        console.error('上报失败:', error)
        uni.hideLoading()
        uni.showToast({
          title: error.message || '上报失败，请重试',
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
  padding-bottom: calc(140rpx + env(safe-area-inset-bottom));
}

.form-section {
  background: $card-background;
  margin: $spacing-md;
  border-radius: $radius-lg;
  padding: $padding-card;
  box-shadow: $shadow-card;
}

.form-item {
  margin-bottom: $spacing-lg;

  &:last-child {
    margin-bottom: 0;
  }

  .label {
    display: block;
    font-size: $font-size-lg;
    font-weight: $font-weight-bold;
    color: $text-primary;
    margin-bottom: $spacing-sm;
  }
}

.photo-upload {
  .photo-preview {
    position: relative;
    width: 100%;
    height: 400rpx;
    border-radius: $radius-md;
    overflow: hidden;
    box-shadow: $shadow-sm;

    .photo {
      width: 100%;
      height: 100%;
    }

    .photo-remove {
      position: absolute;
      top: 16rpx;
      right: 16rpx;
      width: 60rpx;
      height: 60rpx;
      background: rgba(0, 0, 0, 0.6);
      color: #ffffff;
      border-radius: 50%;
      display: flex;
      align-items: center;
      justify-content: center;
      font-size: 40rpx;
      font-weight: bold;
    }
  }

  .photo-placeholder {
    width: 100%;
    height: 400rpx;
    background: $background-color;
    border: 2rpx dashed $divider-color;
    border-radius: $radius-md;
    display: flex;
    flex-direction: column;
    align-items: center;
    justify-content: center;
    gap: $spacing-sm;
    transition: all $transition-normal;

    &:active {
      background: $background-green;
      border-color: $primary-green;
    }

    .photo-icon {
      font-size: 80rpx;
    }

    .photo-text {
      font-size: $font-size-body;
      color: $text-secondary;
    }
  }
}

.address-section {
  .address-display {
    background: $background-color;
    border-radius: $radius-md;
    padding: $spacing-md;
    display: flex;
    align-items: center;
    justify-content: space-between;
    margin-bottom: $spacing-sm;
    transition: all $transition-normal;

    &:active {
      background: $background-green;
    }

    .address-text {
      flex: 1;
      font-size: $font-size-body;
      color: $text-primary;
    }

    .address-icon {
      font-size: 40rpx;
      margin-left: $spacing-sm;
    }
  }

  .location-info {
    .location-text {
      font-size: $font-size-small;
      color: $text-secondary;
    }
  }
}

.description-input {
  width: 100%;
  min-height: 200rpx;
  background: $background-color;
  border-radius: $radius-md;
  padding: $spacing-md;
  font-size: $font-size-body;
  color: $text-primary;
  box-sizing: border-box;
}

.char-count {
  display: block;
  text-align: right;
  font-size: $font-size-small;
  color: $text-secondary;
  margin-top: $spacing-xs;
}

.map-section {
  background: $card-background;
  margin: $spacing-md;
  border-radius: $radius-lg;
  padding: $padding-card;
  position: relative;
  box-shadow: $shadow-card;

  .section-header {
    margin-bottom: $spacing-md;
    display: flex;
    justify-content: space-between;
    align-items: center;

    .section-title {
      font-size: $font-size-h3;
      font-weight: $font-weight-bold;
      color: $text-primary;
    }

    .section-tip {
      font-size: $font-size-small;
      color: $text-secondary;
    }
  }

  .map-container {
    position: relative;
    width: 100%;
    height: 500rpx;
    border-radius: $radius-md;
    overflow: hidden;
    box-shadow: $shadow-sm;
  }

  .map {
    width: 100%;
    height: 100%;
    border-radius: $radius-md;
  }

  // 地图中心固定标记点（现代简约风格）
  .map-center-marker {
    position: absolute;
    top: 50%;
    left: 50%;
    transform: translate(-50%, -100%);
    z-index: 100;
    pointer-events: none;
    
    .marker-pin {
      position: relative;
      
      // 主标记点 - 使用圆形设计，更现代
      &::before {
        content: '';
        position: absolute;
        top: -32rpx;
        left: -16rpx;
        width: 32rpx;
        height: 32rpx;
        background: $info-color;
        border-radius: 50%;
        border: 3rpx solid #ffffff;
        box-shadow: 0 2rpx 8rpx rgba(66, 165, 245, 0.35),
                    0 0 0 4rpx rgba(66, 165, 245, 0.1);
        transition: all 0.3s ease;
      }
      
      // 内部白色圆点
      &::after {
        content: '';
        position: absolute;
        top: -24rpx;
        left: -8rpx;
        width: 16rpx;
        height: 16rpx;
        background: #ffffff;
        border-radius: 50%;
      }
    }
  }

  .map-dragging-tip {
    position: absolute;
    top: 50%;
    left: 50%;
    transform: translate(-50%, -50%);
    background: linear-gradient(135deg, rgba(255, 71, 87, 0.95) 0%, rgba(255, 107, 122, 0.95) 100%);
    color: #ffffff;
    padding: 20rpx 40rpx;
    border-radius: 50rpx;
    font-size: $font-size-body;
    font-weight: $font-weight-medium;
    pointer-events: none;
    z-index: 10;
    box-shadow: 0 4rpx 16rpx rgba(255, 71, 87, 0.4);
    backdrop-filter: blur(10rpx);
    animation: tipFadeIn 0.3s ease-out;
  }
  
  @keyframes tipFadeIn {
    from {
      opacity: 0;
      transform: translate(-50%, -50%) scale(0.8);
    }
    to {
      opacity: 1;
      transform: translate(-50%, -50%) scale(1);
    }
  }
}

.tool-point-section {
  background: $card-background;
  margin: $spacing-md;
  border-radius: $radius-lg;
  padding: $padding-card;
  box-shadow: $shadow-card;

  .section-header {
    margin-bottom: $spacing-md;

    .section-title {
      font-size: $font-size-h3;
      font-weight: $font-weight-bold;
      color: $text-primary;
    }
  }

  .tool-point-card {
    background: $gradient-primary;
    border-radius: $radius-md;
    padding: $spacing-lg;
    color: #ffffff;
    box-shadow: $shadow-green;

    .tool-point-name {
      display: block;
      font-size: $font-size-lg;
      font-weight: $font-weight-bold;
      margin-bottom: $spacing-sm;
    }

    .tool-point-address {
      display: block;
      font-size: $font-size-body;
      opacity: 0.9;
      margin-bottom: $spacing-sm;
    }

    .tool-point-distance {
      display: block;
      font-size: $font-size-small;
      opacity: 0.8;
    }
  }
}

.submit-section {
  padding: $spacing-md;
  position: fixed;
  bottom: 0;
  left: 0;
  right: 0;
  background: $card-background;
  box-shadow: 0 -4rpx 12rpx rgba(0, 0, 0, 0.05);
  padding-bottom: calc($spacing-md + env(safe-area-inset-bottom));
  z-index: 100;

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

    &[disabled] {
      background: $text-disabled;
      color: #ffffff;
      box-shadow: none;
    }
  }
}
</style>

