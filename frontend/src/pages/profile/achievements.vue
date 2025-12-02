<template>
  <view class="container">
    <PageHeader title="我的成就" subtitle="记录你的每一次贡献" illustration="🏆" />
    
    <view class="content-area">
      <!-- 成就概览 -->
      <view class="summary-card">
        <view class="summary-item">
          <text class="value">{{ achievements.length }}</text>
          <text class="label">获得勋章</text>
        </view>
        <view class="divider"></view>
        <view class="summary-item">
          <text class="value">{{ totalPoints }}</text>
          <text class="label">累计积分</text>
        </view>
      </view>

      <!-- 成就列表 -->
      <view class="section-title">勋章墙</view>
      <view class="badge-grid">
        <view 
          v-for="badge in badges" 
          :key="badge.id"
          class="badge-item"
          :class="{ locked: !badge.unlocked }"
          @click="showBadgeDetail(badge)"
        >
          <view class="badge-icon">{{ badge.icon }}</view>
          <text class="badge-name">{{ badge.name }}</text>
          <text class="badge-status">{{ badge.unlocked ? '已获得' : '未解锁' }}</text>
        </view>
      </view>
    </view>
  </view>
</template>

<script>
import { PageHeader } from '@/components/UI'
import { useUserStore } from '@/store/user'
import { getActiveAchievements } from '@/api/achievement'

export default {
  components: {
    PageHeader
  },
  data() {
    return {
      loading: false,
      achievements: [],
      badges: []
    }
  },
  computed: {
    totalPoints() {
      const userStore = useUserStore()
      return userStore.userInfo?.points || 0
    }
  },
  mounted() {
    this.loadAchievements()
  },
  methods: {
    async loadAchievements() {
      // 检查用户是否已登录
      const userStore = useUserStore()
      if (!userStore.isLoggedIn) {
        uni.showModal({
          title: '需要登录',
          content: '请先登录后再查看成就',
          confirmText: '去登录',
          success: (res) => {
            if (res.confirm) {
              uni.navigateTo({ url: '/pages/login/index' })
            }
          }
        })
        return
      }

      this.loading = true
      try {
        const res = await getActiveAchievements()
        if (res) {
          this.badges = res.map(achievement => ({
            id: achievement.id,
            name: achievement.name,
            icon: achievement.icon,
            unlocked: false, // TODO: 从 user_achievements 表获取解锁状态
            desc: achievement.description,
            condition: achievement.unlockCondition,
            points: achievement.points
          }))
        }
      } catch (error) {
        console.error('加载成就失败:', error)
        if (error.message && error.message.includes('403')) {
          uni.showModal({
            title: '需要登录',
            content: '登录已过期，请重新登录',
            confirmText: '去登录',
            success: (res) => {
              if (res.confirm) {
                uni.navigateTo({ url: '/pages/login/index' })
              }
            }
          })
        } else {
          uni.showToast({ title: '加载失败', icon: 'none' })
        }
      } finally {
        this.loading = false
      }
    },
    showBadgeDetail(badge) {
      uni.showModal({
        title: badge.name,
        content: `${badge.desc}\n\n解锁条件：${badge.condition}\n奖励积分：${badge.points}\n\n${badge.unlocked ? '🎉 已达成！' : '🔒 继续加油！'}`,
        showCancel: false,
        confirmText: '知道了'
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

.summary-card {
  background: linear-gradient(135deg, $primary-green 0%, #4CAF50 100%);
  border-radius: $radius-lg;
  padding: $spacing-lg;
  display: flex;
  align-items: center;
  justify-content: space-around;
  color: #fff;
  margin-bottom: $spacing-xl;
  box-shadow: $shadow-card;

  .summary-item {
    display: flex;
    flex-direction: column;
    align-items: center;
    gap: $spacing-xs;

    .value {
      font-size: 48rpx;
      font-weight: bold;
    }

    .label {
      font-size: $font-size-small;
      opacity: 0.9;
    }
  }

  .divider {
    width: 2rpx;
    height: 60rpx;
    background: rgba(255, 255, 255, 0.3);
  }
}

.section-title {
  font-size: $font-size-h3;
  font-weight: bold;
  color: $text-primary;
  margin-bottom: $spacing-md;
  padding-left: $spacing-xs;
}

.badge-grid {
  display: grid;
  grid-template-columns: repeat(3, 1fr);
  gap: $spacing-md;

  .badge-item {
    background: $card-background;
    border-radius: $radius-lg;
    padding: $spacing-md;
    display: flex;
    flex-direction: column;
    align-items: center;
    gap: $spacing-xs;
    box-shadow: $shadow-sm;
    transition: all $transition-normal;

    &.locked {
      opacity: 0.6;
      filter: grayscale(1);
      
      .badge-status {
        color: $text-disabled;
      }
    }

    &:active {
      transform: scale(0.95);
    }

    .badge-icon {
      font-size: 64rpx;
      margin-bottom: $spacing-xs;
    }

    .badge-name {
      font-size: $font-size-body;
      font-weight: 500;
      color: $text-primary;
    }

    .badge-status {
      font-size: $font-size-mini;
      color: $primary-green;
    }
  }
}
</style>
