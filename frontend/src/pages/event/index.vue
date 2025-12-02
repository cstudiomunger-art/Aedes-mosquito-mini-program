<template>
  <view class="container">
    <PageHeader title="活动报名" subtitle="参与社区活动" illustration="🚩" />
    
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

      <!-- 活动列表 -->
      <Loading v-if="loading" />
      <EmptyState v-else-if="!loading && eventList.length === 0" 
        icon="🚩" 
        message="暂无活动" 
      />
      <view v-else class="event-list">
        <view 
          v-for="event in eventList" 
          :key="event.id"
          class="event-card"
          @click="navigateToDetail(event.id)"
        >
          <image class="event-cover" :src="event.coverImage" mode="aspectFill" />
          <view class="event-content">
            <view class="event-header">
              <text class="event-title">{{ event.title }}</text>
              <StatusBadge :status="event.status" />
            </view>
            <text class="event-desc">{{ event.description }}</text>
            <view class="event-meta">
              <view class="meta-item">
                <text class="icon">📍</text>
                <text>{{ event.location }}</text>
              </view>
              <view class="meta-item">
                <text class="icon">🕐</text>
                <text>{{ event.startTime }}</text>
              </view>
              <view class="meta-item">
                <text class="icon">👥</text>
                <text>{{ event.currentParticipants }}/{{ event.maxParticipants }}</text>
              </view>
            </view>
          </view>
        </view>
      </view>
    </view>
  </view>
</template>

<script>
import { PageHeader, Loading, EmptyState, StatusBadge } from '@/components/UI'
import { getEvents } from '@/api/event'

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
      currentTab: 'upcoming',
      tabs: [
        { label: '即将开始', value: 'upcoming' },
        { label: '进行中', value: 'ongoing' },
        { label: '已结束', value: 'finished' }
      ],
      eventList: []
    }
  },
  onLoad() {
    this.loadEvents()
  },
  methods: {
    async loadEvents() {
      this.loading = true
      try {
        const res = await getEvents({
          status: this.currentTab === 'upcoming' ? 'recruiting' : 
                 this.currentTab === 'ongoing' ? 'ongoing' : 'finished',
          page: 1,
          pageSize: 20
        })
        
        if (res) {
          this.eventList = res.content || []
        }
      } catch (error) {
        console.error('加载活动失败:', error)
        uni.showToast({ title: '加载失败', icon: 'none' })
      } finally {
        this.loading = false
      }
    },
    switchTab(tab) {
      this.currentTab = tab
      this.loadEvents()
    },
    navigateToDetail(id) {
      uni.navigateTo({ url: `/pages/event/detail?id=${id}` })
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
    transition: all $transition-normal;

    &.active {
      background: $primary-green;
      color: #fff;
      font-weight: 500;
    }
  }
}

.event-list {
  display: flex;
  flex-direction: column;
  gap: $spacing-lg;
}

.event-card {
  background: $card-background;
  border-radius: $radius-lg;
  overflow: hidden;
  box-shadow: $shadow-card;

  .event-cover {
    width: 100%;
    height: 300rpx;
    background: $background-color;
  }

  .event-content {
    padding: $padding-card;

    .event-header {
      display: flex;
      justify-content: space-between;
      align-items: center;
      margin-bottom: $spacing-sm;

      .event-title {
        font-size: $font-size-h3;
        font-weight: bold;
        color: $text-primary;
      }
    }

    .event-desc {
      display: block;
      font-size: $font-size-body;
      color: $text-secondary;
      margin-bottom: $spacing-md;
      @include text-ellipsis(2);
    }

    .event-meta {
      display: flex;
      flex-direction: column;
      gap: $spacing-sm;

      .meta-item {
        display: flex;
        align-items: center;
        gap: $spacing-sm;
        font-size: $font-size-small;
        color: $text-secondary;

        .icon {
          font-size: 24rpx;
        }
      }
    }
  }
}
</style>
