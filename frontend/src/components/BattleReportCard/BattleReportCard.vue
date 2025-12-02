<template>
  <view class="battle-report-card">
    <view class="card-header">
      <text class="title">今日战报</text>
    </view>
    <view class="card-content">
      <view class="stat-item">
        <text class="stat-value">{{ summaryData.totalReports || 0 }}</text>
        <text class="stat-label">总上报数</text>
      </view>
      <view class="stat-item">
        <text class="stat-value">{{ summaryData.cleanedReportsToday || 0 }}</text>
        <text class="stat-label">今日清理</text>
      </view>
      <view class="stat-item">
        <text class="stat-value">{{ summaryData.activeUsers || 0 }}</text>
        <text class="stat-label">活跃用户</text>
      </view>
    </view>
  </view>
</template>

<script setup>
defineProps({
  summaryData: {
    type: Object,
    required: true,
    default: () => ({
      totalReports: 0,
      cleanedReportsToday: 0,
      activeUsers: 0
    })
  }
})
</script>

<style lang="scss" scoped>
.battle-report-card {
  background: linear-gradient(135deg, #667eea 0%, #764ba2 100%);
  border-radius: 16rpx;
  padding: 32rpx;
  margin: 24rpx;
  box-shadow: 0 8rpx 16rpx rgba(0, 0, 0, 0.1);

  .card-header {
    margin-bottom: 24rpx;

    .title {
      font-size: 36rpx;
      font-weight: bold;
      color: #ffffff;
    }
  }

  .card-content {
    display: flex;
    justify-content: space-around;
    align-items: center;

    .stat-item {
      display: flex;
      flex-direction: column;
      align-items: center;

      .stat-value {
        font-size: 48rpx;
        font-weight: bold;
        color: #ffffff;
        margin-bottom: 8rpx;
      }

      .stat-label {
        font-size: 24rpx;
        color: rgba(255, 255, 255, 0.8);
      }
    }
  }
}
</style>

