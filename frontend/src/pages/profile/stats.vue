<template>
  <view class="container">
    <PageHeader title="数据统计" subtitle="你的贡献一目了然" illustration="📊" />
    
    <view class="content-area">
      <!-- 核心指标 -->
      <view class="stats-grid">
        <view class="stat-card">
          <text class="label">巡逻上报</text>
          <text class="value">12</text>
          <text class="unit">次</text>
        </view>
        <view class="stat-card">
          <text class="label">志愿服务</text>
          <text class="value">8.5</text>
          <text class="unit">小时</text>
        </view>
        <view class="stat-card">
          <text class="label">清理隐患</text>
          <text class="value">25</text>
          <text class="unit">处</text>
        </view>
        <view class="stat-card">
          <text class="label">获得积分</text>
          <text class="value">{{ userPoints }}</text>
          <text class="unit">分</text>
        </view>
      </view>

      <!-- 月度趋势 (模拟图表) -->
      <view class="chart-section">
        <view class="section-header">
          <text class="title">近6个月活跃度</text>
        </view>
        <view class="chart-container">
          <view class="bar-chart">
            <view 
              v-for="(item, index) in monthlyData" 
              :key="index"
              class="bar-item"
            >
              <view class="bar" :style="{ height: item.height + '%' }"></view>
              <text class="month">{{ item.month }}</text>
            </view>
          </view>
        </view>
      </view>

      <!-- 贡献分布 -->
      <view class="chart-section">
        <view class="section-header">
          <text class="title">贡献类型分布</text>
        </view>
        <view class="distribution-list">
          <view class="dist-item" v-for="(item, index) in distribution" :key="index">
            <view class="dist-info">
              <text class="name">{{ item.name }}</text>
              <text class="percentage">{{ item.percentage }}%</text>
            </view>
            <view class="progress-bg">
              <view class="progress-bar" :style="{ width: item.percentage + '%', backgroundColor: item.color }"></view>
            </view>
          </view>
        </view>
      </view>
    </view>
  </view>
</template>

<script>
import { PageHeader } from '@/components/UI'
import { useUserStore } from '@/store/user'

export default {
  components: {
    PageHeader
  },
  data() {
    return {
      monthlyData: [
        { month: '6月', height: 30 },
        { month: '7月', height: 50 },
        { month: '8月', height: 80 },
        { month: '9月', height: 60 },
        { month: '10月', height: 40 },
        { month: '11月', height: 70 }
      ],
      distribution: [
        { name: '巡逻上报', percentage: 45, color: '#4CAF50' },
        { name: '志愿活动', percentage: 30, color: '#FF9800' },
        { name: '科普学习', percentage: 15, color: '#2196F3' },
        { name: '其他', percentage: 10, color: '#9E9E9E' }
      ]
    }
  },
  computed: {
    userPoints() {
      const userStore = useUserStore()
      return userStore.userInfo?.points || 0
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

.stats-grid {
  display: grid;
  grid-template-columns: repeat(2, 1fr);
  gap: $spacing-md;
  margin-bottom: $spacing-lg;

  .stat-card {
    background: $card-background;
    border-radius: $radius-lg;
    padding: $spacing-md;
    display: flex;
    flex-direction: column;
    align-items: center;
    box-shadow: $shadow-sm;

    .label {
      font-size: $font-size-small;
      color: $text-secondary;
      margin-bottom: $spacing-xs;
    }

    .value {
      font-size: 48rpx;
      font-weight: bold;
      color: $primary-green;
    }

    .unit {
      font-size: $font-size-mini;
      color: $text-secondary;
    }
  }
}

.chart-section {
  background: $card-background;
  border-radius: $radius-lg;
  padding: $spacing-md;
  margin-bottom: $spacing-lg;
  box-shadow: $shadow-sm;

  .section-header {
    margin-bottom: $spacing-lg;
    
    .title {
      font-size: $font-size-h3;
      font-weight: bold;
      color: $text-primary;
      border-left: 8rpx solid $primary-green;
      padding-left: $spacing-sm;
    }
  }
}

.chart-container {
  height: 300rpx;
  display: flex;
  align-items: flex-end;
  padding-bottom: $spacing-sm;

  .bar-chart {
    width: 100%;
    height: 100%;
    display: flex;
    justify-content: space-between;
    align-items: flex-end;
    padding: 0 $spacing-md;

    .bar-item {
      display: flex;
      flex-direction: column;
      align-items: center;
      gap: $spacing-xs;
      width: 60rpx;
      height: 100%;
      justify-content: flex-end;

      .bar {
        width: 20rpx;
        background: $primary-green;
        border-radius: $radius-sm $radius-sm 0 0;
        transition: height 0.5s ease;
      }

      .month {
        font-size: $font-size-mini;
        color: $text-secondary;
      }
    }
  }
}

.distribution-list {
  display: flex;
  flex-direction: column;
  gap: $spacing-md;

  .dist-item {
    .dist-info {
      display: flex;
      justify-content: space-between;
      margin-bottom: $spacing-xs;
      font-size: $font-size-small;
      color: $text-primary;
    }

    .progress-bg {
      height: 12rpx;
      background: $background-color;
      border-radius: $radius-round;
      overflow: hidden;

      .progress-bar {
        height: 100%;
        border-radius: $radius-round;
        transition: width 0.5s ease;
      }
    }
  }
}
</style>
