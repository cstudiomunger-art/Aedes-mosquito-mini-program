<template>
  <view class="container">
    <PageHeader title="我的志愿记录" subtitle="查看参与的活动" illustration="📋" />
    
    <view class="content-area">
      <!-- 统计卡片 -->
      <view class="stats-card" v-if="stats">
        <view class="stat-item">
          <text class="value">{{ stats.totalHours }}</text>
          <text class="label">累计时长(小时)</text>
        </view>
        <view class="stat-item">
          <text class="value">{{ stats.activityCount }}</text>
          <text class="label">参与活动(次)</text>
        </view>
      </view>

      <!-- 活动列表 -->
      <view class="section-title">参与记录</view>
      
      <Loading v-if="loading" />
      <EmptyState v-else-if="!loading && activities.length === 0" 
        icon="📋" 
        message="暂无参与记录" 
      />
      <view v-else class="activity-list">
        <view 
          v-for="item in activities" 
          :key="item.id"
          class="activity-card"
          @click="navigateToDetail(item.activityId)"
        >
          <view class="card-header">
            <text class="activity-title">{{ item.activityTitle }}</text>
            <StatusBadge :status="item.status" />
          </view>
          <view class="card-info">
            <view class="info-item">
              <text class="icon">📍</text>
              <text>{{ item.location }}</text>
            </view>
            <view class="info-item">
              <text class="icon">🕐</text>
              <text>{{ formatTime(item.startTime) }}</text>
            </view>
            <view class="info-item">
              <text class="icon">⏱️</text>
              <text>服务时长：{{ item.serviceHours }}小时</text>
            </view>
          </view>
        </view>
      </view>
    </view>
  </view>
</template>

<script>
import { PageHeader, Loading, EmptyState, StatusBadge } from '@/components/UI'
import { useUserStore } from '@/store/user'
import { getVolunteerInfo, getUserParticipations, getVolunteerActivities } from '@/api/volunteer'

export default {
  components: {
    PageHeader,
    Loading,
    EmptyState,
    StatusBadge
  },
  data() {
    return {
      loading: true,
      stats: null,
      activities: []
    }
  },
  onLoad() {
    this.loadStats()
    this.loadActivities()
  },
  methods: {
    async loadStats() {
      try {
        const userStore = useUserStore()
        const userId = userStore.userId
        if (!userId) return

        const res = await getVolunteerInfo(userId)
        
        if (res) {
          this.stats = {
            totalHours: res.totalHours || 0,
            activityCount: res.activityCount || 0
          }
        }
      } catch (error) {
        console.error('加载统计失败:', error)
      }
    },
    async loadActivities() {
      this.loading = true
      try {
        const userStore = useUserStore()
        const userId = userStore.userId
        if (!userId) {
          this.loading = false
          return
        }

        const [participations, allActivitiesRes] = await Promise.all([
          getUserParticipations(userId),
          getVolunteerActivities({ page: 1, pageSize: 100 })
        ])
        
        const allActivities = allActivitiesRes?.content || []
        
        // 合并数据
        if (participations) {
          this.activities = participations.map(p => {
            const activity = allActivities.find(a => a.id === p.activityId)
            return {
              ...p,
              activityTitle: activity?.title || '未知活动',
              location: activity?.location || '',
              startTime: activity?.startTime || '',
              serviceHours: activity?.serviceHours || 0
            }
          })
        }
      } catch (error) {
        console.error('加载活动失败:', error)
        uni.showToast({ title: '加载失败', icon: 'none' })
      } finally {
        this.loading = false
      }
    },
    formatTime(time) {
      if (!time) return ''
      return time.replace('T', ' ').substring(0, 16)
    },
    navigateToDetail(activityId) {
      uni.navigateTo({ url: `/pages/volunteer/detail?id=${activityId}` })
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

.stats-card {
  background: linear-gradient(135deg, #FF9800 0%, #FF6F00 100%);
  border-radius: $radius-lg;
  padding: $padding-card;
  margin-bottom: $spacing-lg;
  box-shadow: $shadow-card;
  display: flex;
  justify-content: space-around;

  .stat-item {
    display: flex;
    flex-direction: column;
    align-items: center;
    color: #fff;

    .value {
      font-size: 48rpx;
      font-weight: bold;
      margin-bottom: $spacing-xs;
    }

    .label {
      font-size: $font-size-small;
      opacity: 0.9;
    }
  }
}

.section-title {
  font-size: $font-size-h3;
  font-weight: bold;
  color: $text-primary;
  margin-bottom: $spacing-md;
  padding-left: $spacing-sm;
  border-left: 8rpx solid #FF9800;
}

.activity-list {
  display: flex;
  flex-direction: column;
  gap: $spacing-md;
}

.activity-card {
  background: $card-background;
  border-radius: $radius-lg;
  padding: $padding-card;
  box-shadow: $shadow-sm;

  .card-header {
    display: flex;
    justify-content: space-between;
    align-items: center;
    margin-bottom: $spacing-md;

    .activity-title {
      font-size: $font-size-h3;
      font-weight: 500;
      color: $text-primary;
    }
  }

  .card-info {
    display: flex;
    flex-direction: column;
    gap: $spacing-sm;

    .info-item {
      display: flex;
      align-items: center;
      gap: $spacing-sm;
      font-size: $font-size-body;
      color: $text-secondary;

      .icon {
        font-size: 24rpx;
      }
    }
  }
}
</style>
