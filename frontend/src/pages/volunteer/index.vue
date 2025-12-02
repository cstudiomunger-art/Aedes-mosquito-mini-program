<template>
  <view class="container">
    <PageHeader title="志愿者" subtitle="为社区贡献力量" illustration="🙋" />
    
    <view class="content-area">
      <!-- 志愿者状态卡片 -->
      <view class="volunteer-card" v-if="volunteerInfo">
        <view class="status-badge" :class="volunteerInfo.status">
          {{ getStatusText(volunteerInfo.status) }}
        </view>
        <view class="info-row">
          <text class="label">累计服务时长</text>
          <text class="value">{{ volunteerInfo.totalHours }} 小时</text>
        </view>
        <view class="info-row">
          <text class="label">参与活动次数</text>
          <text class="value">{{ volunteerInfo.activityCount }} 次</text>
        </view>
      </view>

      <view class="join-card" v-else @click="handleJoinVolunteer">
        <text class="title">加入志愿者队伍</text>
        <text class="desc">参与社区服务，获取志愿时长和积分奖励</text>
        <view class="join-btn">
          <text>立即报名</text>
        </view>
      </view>

      <!-- 活动列表 -->
      <view class="section-title">志愿活动</view>
      
      <Loading v-if="loading" />
      <EmptyState v-else-if="!loading && activities.length === 0" 
        icon="🙋" 
        message="暂无志愿活动" 
      />
      <view v-else class="activity-list">
        <view 
          v-for="activity in activities" 
          :key="activity.id"
          class="activity-card"
          @click="navigateToDetail(activity.id)"
        >
          <view class="activity-header">
            <text class="activity-title">{{ activity.title }}</text>
            <StatusBadge :status="activity.status" />
          </view>
          <view class="activity-info">
            <view class="info-item">
              <text class="icon">📍</text>
              <text>{{ activity.location }}</text>
            </view>
            <view class="info-item">
              <text class="icon">🕐</text>
              <text>{{ activity.startTime }}</text>
            </view>
            <view class="info-item">
              <text class="icon">👥</text>
              <text>{{ activity.currentParticipants }}/{{ activity.maxParticipants }}</text>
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
import { getVolunteerInfo, getVolunteerActivities, registerVolunteer } from '@/api/volunteer'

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
      volunteerInfo: null,
      activities: []
    }
  },
  onLoad() {
    this.loadVolunteerInfo()
    this.loadActivities()
  },
  methods: {
    async loadVolunteerInfo() {
      try {
        const userStore = useUserStore()
        const userId = userStore.userId
        
        if (!userId) return

        const res = await getVolunteerInfo(userId)
        
        if (res) {
          this.volunteerInfo = res
        }
      } catch (error) {
        console.error('加载志愿者信息失败', error)
      }
    },
    async loadActivities() {
      this.loading = true
      try {
        const res = await getVolunteerActivities({
          status: 'recruiting',
          page: 1,
          pageSize: 20
        })
        
        if (res) {
          this.activities = res.content || []
        }
      } catch (error) {
        console.error('加载活动失败:', error)
        uni.showToast({ title: '加载失败', icon: 'none' })
      } finally {
        this.loading = false
      }
    },
    getStatusText(status) {
      const map = {
        active: '志愿者',
        inactive: '未激活'
      }
      return map[status] || status
    },
    handleJoinVolunteer() {
      const userStore = useUserStore()
      if (!userStore.isLoggedIn) {
        uni.navigateTo({ url: '/pages/login/index' })
        return
      }

      uni.showModal({
        title: '报名志愿者',
        content: '确认报名成为社区志愿者吗？',
        success: async (res) => {
          if (res.confirm) {
            try {
              const userId = userStore.userId
              await registerVolunteer(userId)
              uni.showToast({ title: '报名成功', icon: 'success' })
              this.loadVolunteerInfo()
            } catch (error) {
              uni.showToast({ title: '报名失败', icon: 'none' })
            }
          }
        }
      })
    },
    navigateToDetail(id) {
      uni.navigateTo({ url: `/pages/volunteer/detail?id=${id}` })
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

.volunteer-card {
  background: linear-gradient(135deg, #FF9800 0%, #FF6F00 100%);
  border-radius: $radius-lg;
  padding: $padding-card;
  margin-bottom: $spacing-lg;
  box-shadow: $shadow-card;
  position: relative;

  .status-badge {
    position: absolute;
    top: $spacing-md;
    right: $spacing-md;
    background: rgba(255, 255, 255, 0.3);
    color: #fff;
    padding: 4rpx 16rpx;
    border-radius: $radius-round;
    font-size: $font-size-small;
  }

  .info-row {
    display: flex;
    justify-content: space-between;
    align-items: center;
    padding: $spacing-sm 0;
    color: #fff;

    .label {
      font-size: $font-size-body;
      opacity: 0.9;
    }

    .value {
      font-size: $font-size-h3;
      font-weight: bold;
    }
  }
}

.join-card {
  background: $card-background;
  border-radius: $radius-lg;
  padding: $padding-card;
  margin-bottom: $spacing-lg;
  text-align: center;
  box-shadow: $shadow-card;

  .title {
    display: block;
    font-size: $font-size-h3;
    font-weight: bold;
    color: $text-primary;
    margin-bottom: $spacing-sm;
  }

  .desc {
    display: block;
    font-size: $font-size-body;
    color: $text-secondary;
    margin-bottom: $spacing-lg;
  }

  .join-btn {
    background: $primary-green;
    color: #fff;
    padding: $spacing-md $spacing-xl;
    border-radius: $radius-round;
    display: inline-block;
    font-weight: 500;
  }
}

.section-title {
  font-size: $font-size-h3;
  font-weight: bold;
  color: $text-primary;
  margin-bottom: $spacing-md;
  padding-left: $spacing-sm;
  border-left: 8rpx solid $primary-green;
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

  .activity-header {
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

  .activity-info {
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
