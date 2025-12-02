<template>
  <view class="container" :class="{ 'page-loaded': pageLoaded }">
    <!-- 8.2 使用带插图的PageHeader -->
    <PageHeader 
      title="社区巡逻队" 
      subtitle="发现孳生地，立即上报"
      illustration="🚶"
      :class="{ 'fade-in': pageLoaded }"
    />

    <!-- 悬浮上报按钮 (FAB) -->
    <view class="fab-container" :class="{ 'scale-in': pageLoaded }" :style="{ 'animation-delay': '0.2s' }">
      <button class="fab-btn" @click="handleReport">
        <text class="fab-icon">📷</text>
        <text class="fab-text">上报</text>
      </button>
    </view>

    <view class="map-section" :class="{ 'fade-in': pageLoaded }" :style="{ 'animation-delay': '0.3s' }">
      <map
        :latitude="latitude"
        :longitude="longitude"
        :markers="markers"
        class="map"
        @tap="handleMapTap"
      />
    </view>

    <view class="reports-section" :class="{ 'fade-in': pageLoaded }" :style="{ 'animation-delay': '0.4s' }">
      <view class="section-header">
        <text class="section-title">附近孳生地</text>
      </view>
      <!-- 9.3 使用骨架屏组件 -->
      <Skeleton v-if="loading" :count="3" />
      <!-- 10.2 使用ErrorState组件 -->
      <ErrorState 
        v-else-if="error"
        icon="📡"
        title="加载失败"
        :message="errorMessage"
        @retry="loadNearbyPoints"
      />
      <!-- 8.2 使用EmptyState组件 -->
      <EmptyState 
        v-else-if="nearbyPoints.length === 0"
        illustration="📍"
        title="附近暂无孳生地"
        description="点击上方按钮上报新的孳生地"
      />
      <view v-else class="points-list">
        <view
          v-for="(point, index) in nearbyPoints"
          :key="point.id"
          class="point-item"
          :class="{ 'fade-in-up': pageLoaded }"
          :style="{ 'animation-delay': `${0.5 + index * 0.1}s` }"
          @click="handlePointClick(point)"
        >
          <image class="point-photo" :src="point.photoUrl" mode="aspectFill" />
          <view class="point-info">
            <StatusBadge :type="getStatusType(point.status)" :text="getStatusText(point.status)" />
            <text class="point-description">{{ point.description || '无描述' }}</text>
            <text class="point-time">{{ formatTime(point.createdAt) }}</text>
          </view>
        </view>
      </view>
    </view>
  </view>
</template>

<script>
import { getNearbyPoints, reportPoint } from '@/api/patrol'
import { useUserStore } from '@/store/user.js'
import { PageHeader, StatusBadge, EmptyState, ErrorState, Loading, Skeleton } from '@/components/UI'

export default {
  components: {
    PageHeader,
    StatusBadge,
    EmptyState,
    ErrorState,
    Loading,
    Skeleton
  },
  data() {
    return {
      pageLoaded: false,
      loading: false,
      error: false,
      errorMessage: '',
      latitude: 39.908823,
      longitude: 116.397470,
      markers: [],
      nearbyPoints: []
    }
  },
  onReady() {
    setTimeout(() => {
      this.pageLoaded = true
    }, 100)
  },
  onLoad() {
    this.loadLocation()
  },
  onPullDownRefresh() {
    this.loadLocation()
    setTimeout(() => {
      uni.stopPullDownRefresh()
    }, 1000)
  },
  methods: {
    loadLocation() {
      uni.getLocation({
        type: 'gcj02',
        success: (res) => {
          this.latitude = res.latitude
          this.longitude = res.longitude
          this.loadNearbyPoints()
        },
        fail: () => {
          uni.showToast({
            title: '获取位置失败',
            icon: 'none'
          })
          this.loadNearbyPoints()
        }
      })
    },
    async loadNearbyPoints() {
      this.loading = true
      this.error = false
      try {
        const data = await getNearbyPoints(this.latitude, this.longitude, 1000)
        this.nearbyPoints = data || []
        
        this.markers = this.nearbyPoints.map(point => ({
          id: point.id,
          latitude: point.latitude,
          longitude: point.longitude,
          title: point.description || '孳生地',
          // 使用默认marker，不指定iconPath
          width: 30,
          height: 30
        }))
      } catch (error) {
        console.error('加载附近孳生地失败:', error)
        this.error = true
        this.errorMessage = error.message || '网络连接失败，请检查网络后重试'
      } finally {
        this.loading = false
      }
    },
    handleReport() {
      // 检查登录状态
      const userStore = useUserStore()
      if (!userStore.isLoggedIn) {
        uni.showModal({
          title: '提示',
          content: '请先登录后再上报孳生地',
          showCancel: false
        })
        return
      }
      
      // 跳转到上报页面
      uni.navigateTo({
        url: '/pages/patrol/report'
      })
    },
    handleMapTap() {
      this.loadNearbyPoints()
    },
    handlePointClick(point) {
      uni.showModal({
        title: '孳生地详情',
        content: point.description || '无描述',
        showCancel: false
      })
    },
    getStatusType(status) {
      const statusMap = {
        'PENDING': 'pending',
        'PROCESSING': 'info',
        'COMPLETED': 'success'
      }
      return statusMap[status] || 'info'
    },
    getStatusText(status) {
      const statusMap = {
        'PENDING': '待处理',
        'PROCESSING': '处理中',
        'COMPLETED': '已完成'
      }
      return statusMap[status] || status
    },
    formatTime(timeStr) {
      if (!timeStr) return ''
      const date = new Date(timeStr)
      return `${date.getMonth() + 1}-${date.getDate()} ${date.getHours()}:${date.getMinutes()}`
    }
  }
}
</script>

<style lang="scss" scoped>
@use '@/styles/_variables.scss' as *;
@use '@/styles/_mixins.scss' as *;

.container {
  min-height: 100vh;
  background: linear-gradient(to bottom, $background-color 0%, $card-background 100%);
  opacity: 0;
  transition: opacity 0.5s ease-in-out;
}

.container.page-loaded {
  opacity: 1;
}

/* 动画定义 */
@keyframes fadeIn {
  from {
    opacity: 0;
  }
  to {
    opacity: 1;
  }
}

@keyframes slideUp {
  from {
    opacity: 0;
    transform: translateY(40rpx);
  }
  to {
    opacity: 1;
    transform: translateY(0);
  }
}

@keyframes fadeInUp {
  from {
    opacity: 0;
    transform: translateY(30rpx);
  }
  to {
    opacity: 1;
    transform: translateY(0);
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

.fade-in {
  animation: fadeIn 0.6s ease-out forwards;
}

.slide-up {
  animation: slideUp 0.6s ease-out forwards;
  opacity: 0;
}

.fade-in-up {
  animation: fadeInUp 0.6s ease-out forwards;
  opacity: 0;
}

// Header styles now handled by PageHeader component

@keyframes scaleIn {
  from {
    opacity: 0;
    transform: scale(0.8);
  }
  to {
    opacity: 1;
    transform: scale(1);
  }
}

.scale-in {
  animation: scaleIn 0.5s ease-out forwards;
  opacity: 0;
}

.fab-container {
  position: fixed;
  bottom: calc(120rpx + env(safe-area-inset-bottom) + 32rpx);
  right: 32rpx;
  z-index: 100;
  pointer-events: auto;

  .fab-btn {
    width: 120rpx;
    height: 120rpx;
    border-radius: 50%;
    background: $gradient-primary;
    box-shadow: $shadow-lg;
    display: flex;
    flex-direction: column;
    align-items: center;
    justify-content: center;
    border: none;
    padding: 0;
    transition: all $transition-normal cubic-bezier(0.4, 0, 0.2, 1);
    position: relative;
    overflow: hidden;

    &::before {
      content: '';
      position: absolute;
      top: 0;
      left: 0;
      right: 0;
      bottom: 0;
      background: linear-gradient(135deg, rgba(255,255,255,0.2) 0%, rgba(255,255,255,0) 100%);
      opacity: 0;
      transition: opacity 0.3s;
    }

    &:active {
      transform: scale(0.9);
      box-shadow: $shadow-md;

      &::before {
        opacity: 1;
      }
    }

    .fab-icon {
      font-size: 48rpx;
      line-height: 1;
      margin-bottom: 4rpx;
      color: #fff;
    }

    .fab-text {
      font-size: 20rpx;
      color: #fff;
      line-height: 1;
      font-weight: 500;
    }
  }
}

.map-section {
  margin: $spacing-md;
  border-radius: $radius-lg;
  overflow: hidden;
  box-shadow: $shadow-card;
  transition: transform $transition-normal ease;

  .map {
    width: 100%;
    height: 400rpx;
  }
}

.reports-section {
  background: $card-background;
  margin: $spacing-md;
  margin-bottom: calc($spacing-md + 120rpx + env(safe-area-inset-bottom));
  border-radius: $radius-lg;
  padding: $padding-card;
  box-shadow: $shadow-card;

  .section-header {
    margin-bottom: $spacing-md;

    .section-title {
      @include heading(h3);
    }
  }

  // Loading state now handled by Loading component
  // Empty state now handled by EmptyState component

  .points-list {
    .point-item {
      display: flex;
      padding: $spacing-md;
      border-radius: $radius-lg;
      margin-bottom: $spacing-sm;
      background: $card-background;
      box-shadow: $shadow-card;
      transition: all $transition-normal cubic-bezier(0.4, 0, 0.2, 1);
      cursor: pointer;

      &:last-child {
        margin-bottom: 0;
      }

      &:active {
        transform: translateY(-2rpx) scale(0.98);
        box-shadow: $shadow-md;
      }

      .point-photo {
        width: 160rpx;
        height: 160rpx;
        border-radius: $radius-md;
        margin-right: $spacing-md;
        transition: transform $transition-normal ease;
        box-shadow: $shadow-sm;
        flex-shrink: 0;
      }

      &:active .point-photo {
        transform: scale(1.02);
      }

      .point-info {
        flex: 1;
        display: flex;
        flex-direction: column;
        gap: $spacing-xs;

        .point-description {
          font-size: $font-size-body;
          color: $text-primary;
          line-height: $line-height-normal;
          font-weight: $font-weight-medium;
        }

        .point-time {
          font-size: $font-size-small;
          color: $text-secondary;
        }
      }
    }
  }
}
</style>
