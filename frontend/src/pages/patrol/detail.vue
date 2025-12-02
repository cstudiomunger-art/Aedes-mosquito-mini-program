<template>
  <view class="container">
    <PageHeader title="上报详情" illustration="📄" />

    <view class="content-area">
      <Loading v-if="loading" />
      
      <ErrorState 
        v-else-if="error" 
        title="加载失败" 
        :message="errorMessage" 
        @retry="loadDetail" 
      />
      
      <view v-else-if="report" class="detail-card">
        <!-- 状态和时间 -->
        <view class="header-row">
          <StatusBadge :type="getStatusType(report.status)" :text="getStatusText(report.status)" />
          <text class="time">{{ formatTime(report.createdAt) }}</text>
        </view>

        <!-- 照片 -->
        <image 
          v-if="report.photoUrl" 
          class="report-photo" 
          :src="report.photoUrl" 
          mode="aspectFill" 
          @click="previewImage(report.photoUrl)"
        />

        <!-- 描述 -->
        <view class="info-section">
          <text class="label">详细描述</text>
          <text class="value">{{ report.description || '无描述' }}</text>
        </view>

        <!-- 地址 -->
        <view class="info-section">
          <text class="label">位置信息</text>
          <text class="value">{{ report.address || '未知地址' }}</text>
          <view class="location-coords">
            <text>经度: {{ report.longitude }}</text>
            <text>纬度: {{ report.latitude }}</text>
          </view>
        </view>

        <!-- 操作按钮 -->
        <view v-if="report.status === 'PENDING'" class="action-section">
          <button class="action-btn primary-btn" @click="handleComplete">
            去清理
          </button>
        </view>
      </view>
    </view>
  </view>
</template>

<script>
import { getPointDetail } from '@/api/patrol'
import { PageHeader, Loading, ErrorState, StatusBadge } from '@/components/UI'

export default {
  components: {
    PageHeader,
    Loading,
    ErrorState,
    StatusBadge
  },
  data() {
    return {
      id: null,
      loading: true,
      error: false,
      errorMessage: '',
      report: null
    }
  },
  onLoad(options) {
    if (options.id) {
      this.id = options.id
      this.loadDetail()
    } else {
      this.error = true
      this.errorMessage = '参数错误'
      this.loading = false
    }
  },
  methods: {
    async loadDetail() {
      this.loading = true
      this.error = false
      try {
        const data = await getPointDetail(this.id)
        this.report = data
      } catch (err) {
        this.error = true
        this.errorMessage = err.message || '加载详情失败'
      } finally {
        this.loading = false
      }
    },
    getStatusType(status) {
      const statusMap = {
        'PENDING': 'pending',
        'PROCESSING': 'info',
        'COMPLETED': 'success'
      }
      return statusMap[status] || 'default'
    },
    getStatusText(status) {
      const statusMap = {
        'PENDING': '待清理',
        'PROCESSING': '处理中',
        'COMPLETED': '已完成'
      }
      return statusMap[status] || status
    },
    formatTime(timeStr) {
      if (!timeStr) return ''
      const date = new Date(timeStr)
      return `${date.getFullYear()}-${date.getMonth() + 1}-${date.getDate()} ${date.getHours()}:${date.getMinutes()}`
    },
    previewImage(url) {
      uni.previewImage({
        urls: [url]
      })
    },
    handleComplete() {
      uni.navigateTo({
        url: `/pages/patrol/complete?pointId=${this.id}`
      })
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
  padding-bottom: env(safe-area-inset-bottom);
}

.content-area {
  padding: $spacing-md;
}

.detail-card {
  background: $card-background;
  border-radius: $radius-lg;
  padding: $padding-card;
  box-shadow: $shadow-card;

  .header-row {
    display: flex;
    justify-content: space-between;
    align-items: center;
    margin-bottom: $spacing-md;

    .time {
      font-size: $font-size-small;
      color: $text-secondary;
    }
  }

  .report-photo {
    width: 100%;
    height: 400rpx;
    border-radius: $radius-md;
    margin-bottom: $spacing-lg;
    background-color: $background-color;
  }

  .info-section {
    margin-bottom: $spacing-lg;

    .label {
      display: block;
      font-size: $font-size-small;
      color: $text-secondary;
      margin-bottom: $spacing-xs;
    }

    .value {
      display: block;
      font-size: $font-size-body;
      color: $text-primary;
      line-height: $line-height-normal;
      font-weight: $font-weight-medium;
    }

    .location-coords {
      margin-top: $spacing-xs;
      display: flex;
      gap: $spacing-md;
      
      text {
        font-size: $font-size-mini;
        color: $text-disabled;
      }
    }
  }

  .action-section {
    margin-top: $spacing-xl;
    padding-top: $spacing-md;
    border-top: 1px solid $divider-color;

    .action-btn {
      width: 100%;
      border-radius: $radius-lg;
      padding: $padding-button-vertical;
      font-size: $font-size-body;
      font-weight: $font-weight-bold;
      border: none;
      display: flex;
      align-items: center;
      justify-content: center;
      transition: all $transition-normal;

      &.primary-btn {
        background: $gradient-primary;
        color: #ffffff;
        box-shadow: $shadow-green;

        &:active {
          transform: scale(0.98);
          box-shadow: $shadow-sm;
        }
      }
    }
  }
}
</style>
