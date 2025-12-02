<template>
  <view class="container">
    <PageHeader title="我的上报" illustration="📝" />

    <view class="content-area">
      <Loading v-if="loading" />
      
      <EmptyState 
        v-else-if="reports.length === 0"
        illustration="📭"
        title="暂无上报记录"
        description="您还没有上报过任何孳生地"
      />
      
      <view v-else class="reports-list">
        <view
          v-for="(report, index) in reports"
          :key="report.id"
          class="report-item"
          :class="{ 'fade-in-up': !loading }"
          :style="{ 'animation-delay': `${index * 0.1}s` }"
          @click="handleReportClick(report)"
        >
          <image class="report-photo" :src="report.photoUrl" mode="aspectFill" />
          <view class="report-info">
            <view class="report-header">
              <StatusBadge :type="getStatusType(report.status)" :text="getStatusText(report.status)" />
              <text class="report-time">{{ formatTime(report.createdAt) }}</text>
            </view>
            <text class="report-description">{{ report.description || '无描述' }}</text>
            <text class="report-address">{{ report.address || '未知地址' }}</text>
            <view v-if="report.status === 'PENDING'" class="action-hint">
              <text>点击上传清理照片完成清理</text>
            </view>
          </view>
        </view>
      </view>
    </view>
  </view>
</template>

<script>
import { getMyReports } from '@/api/patrol'
import { useUserStore } from '@/store/user.js'
import { PageHeader, EmptyState, Loading, StatusBadge } from '@/components/UI'

export default {
  components: {
    PageHeader,
    EmptyState,
    Loading,
    StatusBadge
  },
  data() {
    return {
      loading: false,
      reports: [],
      page: 0,
      size: 20
    }
  },
  computed: {
    userStore() {
      return useUserStore()
    }
  },
  onLoad() {
    if (!this.userStore.isLoggedIn) {
      uni.showModal({
        title: '提示',
        content: '请先登录',
        showCancel: false,
        success: () => {
          uni.navigateBack()
        }
      })
      return
    }
    this.loadReports()
  },
  onPullDownRefresh() {
    this.page = 0
    this.loadReports()
    setTimeout(() => {
      uni.stopPullDownRefresh()
    }, 1000)
  },
  methods: {
    async loadReports() {
      this.loading = true
      try {
        const data = await getMyReports(this.page, this.size)
        if (this.page === 0) {
          this.reports = data.content || []
        } else {
          this.reports = [...this.reports, ...(data.content || [])]
        }
      } catch (error) {
        console.error('加载上报列表失败:', error)
        uni.showToast({
          title: '加载失败',
          icon: 'none'
        })
      } finally {
        this.loading = false
      }
    },
    handleReportClick(report) {
      if (report.status === 'PENDING') {
        // 跳转到完成清理页面
        uni.navigateTo({
          url: `/pages/patrol/complete?pointId=${report.id}`
        })
      } else {
        // 查看详情
        uni.navigateTo({
          url: `/pages/patrol/detail?id=${report.id}`
        })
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
  background: $background-color;
  padding-bottom: env(safe-area-inset-bottom);
}

.content-area {
  padding: $spacing-md;
}

.reports-list {
  .report-item {
    background: $card-background;
    border-radius: $radius-lg;
    padding: $padding-card;
    margin-bottom: $spacing-md;
    display: flex;
    box-shadow: $shadow-card;
    transition: all $transition-normal cubic-bezier(0.4, 0, 0.2, 1);

    &:active {
      transform: translateY(-2rpx);
      box-shadow: $shadow-md;
    }

    .report-photo {
      width: 200rpx;
      height: 200rpx;
      border-radius: $radius-md;
      margin-right: $spacing-md;
      background-color: $background-color;
    }

    .report-info {
      flex: 1;
      display: flex;
      flex-direction: column;
      overflow: hidden;

      .report-header {
        display: flex;
        justify-content: space-between;
        align-items: center;
        margin-bottom: $spacing-xs;

        .report-time {
          font-size: $font-size-small;
          color: $text-secondary;
        }
      }

      .report-description {
        font-size: $font-size-body;
        color: $text-primary;
        margin-bottom: $spacing-xs;
        overflow: hidden;
        text-overflow: ellipsis;
        display: -webkit-box;
        -webkit-line-clamp: 2;
        -webkit-box-orient: vertical;
        font-weight: $font-weight-medium;
      }

      .report-address {
        font-size: $font-size-small;
        color: $text-secondary;
        margin-bottom: $spacing-sm;
        white-space: nowrap;
        overflow: hidden;
        text-overflow: ellipsis;
      }

      .action-hint {
        margin-top: auto;
        padding: $spacing-xs $spacing-sm;
        background: $badge-info-bg;
        border-radius: $radius-sm;
        display: inline-block;
        align-self: flex-start;

        text {
          font-size: $font-size-mini;
          color: $badge-info-text;
        }
      }
    }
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

.fade-in-up {
  animation: fadeInUp 0.6s ease-out forwards;
  opacity: 0;
}
</style>

