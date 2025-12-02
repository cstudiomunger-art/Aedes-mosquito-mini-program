<template>
  <view class="container">
    <PageHeader title="我的报名" subtitle="查看报名记录" illustration="📋" />
    
    <view class="content-area">
      <!-- Tab 切换 -->
      <view class="tabs">
        <view 
          v-for="tab in tabs" 
          :key="tab.value"
          class="tab-item"
          :class="{ active: currentTab === tab.value }"
          @click="switchTab(tab.value)"
        >
          <text>{{ tab.label }}</text>
        </view>
      </view>

      <!-- 报名列表 -->
      <Loading v-if="loading" />
      <EmptyState v-else-if="!loading && registrations.length === 0" 
        icon="📋" 
        message="暂无报名记录" 
      />
      <view v-else class="registration-list">
        <view 
          v-for="item in registrations" 
          :key="item.id"
          class="registration-card"
          @click="navigateToDetail(item.eventId)"
        >
          <view class="card-header">
            <text class="event-title">{{ item.eventTitle }}</text>
            <StatusBadge :status="item.status" />
          </view>
          <view class="card-info">
            <view class="info-item">
              <text class="icon">📍</text>
              <text>{{ item.location }}</text>
            </view>
            <view class="info-item">
              <text class="icon">🕐</text>
              <text>{{ item.startTime }}</text>
            </view>
          </view>
          <view class="card-footer">
            <text class="register-time">报名时间：{{ item.registerTime }}</text>
            <button 
              v-if="item.status === 'registered' && item.canCancel"
              class="cancel-btn"
              size="mini"
              @click.stop="handleCancel(item)"
            >取消报名</button>
          </view>
        </view>
      </view>
    </view>
  </view>
</template>

<script>
import { PageHeader, Loading, EmptyState, StatusBadge } from '@/components/UI'
import { useUserStore } from '@/store/user'
import { getMyRegistrations, cancelRegistration } from '@/api/event'

export default {
  components: {
    PageHeader,
    Loading,
    EmptyState,
    StatusBadge
  },
  data() {
    return {
      currentTab: 0,
      tabs: ['全部', '已报名', '已参加', '已取消'],
      loading: true,
      registrations: []
    }
  },
  computed: {
    filteredRegistrations() {
      if (this.currentTab === 0) return this.registrations
      
      const statusMap = {
        1: 'REGISTERED',
        2: 'ATTENDED',
        3: 'CANCELLED'
      }
      const targetStatus = statusMap[this.currentTab]
      return this.registrations.filter(item => item.status === targetStatus)
    }
  },
  onLoad() {
    this.loadRegistrations()
  },
  methods: {
    async loadRegistrations() {
      this.loading = true
      try {
        const userStore = useUserStore()
        const userId = userStore.userId
        if (!userId) return

        const res = await getMyRegistrations(userId)
        
        if (res) {
          this.registrations = res
        }
      } catch (error) {
        console.error('加载失败:', error)
        uni.showToast({ title: '加载失败', icon: 'none' })
      } finally {
        this.loading = false
      }
    },
    switchTab(index) {
      this.currentTab = index
    },
    getStatusText(status) {
      const map = {
        'REGISTERED': '已报名',
        'ATTENDED': '已参加',
        'CANCELLED': '已取消'
      }
      return map[status] || status
    },
    formatTime(time) {
      if (!time) return ''
      return time.replace('T', ' ').substring(0, 16)
    },
    handleCancel(item) {
      uni.showModal({
        title: '取消报名',
        content: '确定要取消报名吗？',
        success: async (res) => {
          if (res.confirm) {
            try {
              await cancelRegistration(item.id)
              uni.showToast({ title: '取消成功', icon: 'success' })
              this.loadRegistrations()
            } catch (error) {
              uni.showToast({ title: '取消失败', icon: 'none' })
            }
          }
        }
      })
    },
    navigateToDetail(eventId) {
      uni.navigateTo({ url: `/pages/event/detail?id=${eventId}` })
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

.tabs {
  display: flex;
  gap: $spacing-sm;
  margin-bottom: $spacing-lg;

  .tab-item {
    flex: 1;
    text-align: center;
    padding: $spacing-md;
    background: $card-background;
    border-radius: $radius-md;
    font-size: $font-size-body;
    color: $text-secondary;

    &.active {
      background: $primary-green;
      color: #fff;
      font-weight: 500;
    }
  }
}

.registration-list {
  display: flex;
  flex-direction: column;
  gap: $spacing-md;
}

.registration-card {
  background: $card-background;
  border-radius: $radius-lg;
  padding: $padding-card;
  box-shadow: $shadow-sm;

  .card-header {
    display: flex;
    justify-content: space-between;
    align-items: center;
    margin-bottom: $spacing-md;

    .event-title {
      font-size: $font-size-h3;
      font-weight: 500;
      color: $text-primary;
    }
  }

  .card-info {
    display: flex;
    flex-direction: column;
    gap: $spacing-sm;
    margin-bottom: $spacing-md;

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

  .card-footer {
    display: flex;
    justify-content: space-between;
    align-items: center;
    padding-top: $spacing-md;
    border-top: 1rpx solid $background-color;

    .register-time {
      font-size: $font-size-small;
      color: $text-secondary;
    }

    .cancel-btn {
      background: #fff;
      color: #FF6B6B;
      border: 1rpx solid #FF6B6B;
      border-radius: $radius-md;
    }
  }
}
</style>
