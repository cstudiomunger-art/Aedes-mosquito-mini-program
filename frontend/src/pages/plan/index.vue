<template>
  <view class="container" :class="{ 'page-loaded': pageLoaded }">
    <!-- 顶部标题栏 -->
    <view class="top-header" :class="{ 'fade-in': pageLoaded }">
      <text class="header-title">展示台</text>
      <view class="header-actions">
        <text class="action-icon">⋮</text>
        <text class="action-icon">—</text>
        <text class="action-icon">○</text>
      </view>
    </view>

    <!-- 徽章统计 -->
    <view class="badge-stats" :class="{ 'slide-up': pageLoaded }" :style="{ 'animation-delay': '0.2s' }">
      <view class="stat-item">
        <text class="stat-number">{{ totalBadges }}</text>
        <text class="stat-label">总徽章数</text>
      </view>
      <view class="stat-item">
        <text class="stat-number">{{ unlockedBadges }}</text>
        <text class="stat-label">已获得</text>
      </view>
      <view class="stat-item">
        <text class="stat-number">{{ lockedBadges }}</text>
        <text class="stat-label">未解锁</text>
      </view>
    </view>

    <!-- 徽章分类 -->
    <view class="badge-categories" :class="{ 'fade-in': pageLoaded }" :style="{ 'animation-delay': '0.3s' }">
      <view 
        v-for="(category, index) in categories" 
        :key="index"
        class="category-tab"
        :class="{ active: currentCategory === category.key, 'scale-in': pageLoaded }"
        :style="{ 'animation-delay': `${0.4 + index * 0.1}s` }"
        @click="switchCategory(category.key)"
      >
        <text>{{ category.name }}</text>
      </view>
    </view>

    <!-- 徽章列表 -->
    <view class="badge-list">
      <view 
        v-for="(badge, index) in filteredBadges" 
        :key="index"
        class="badge-item"
        :class="{ locked: !badge.unlocked, 'fade-in-up': pageLoaded }"
        :style="{ 'animation-delay': `${0.5 + index * 0.1}s` }"
        @click="viewBadgeDetail(badge)"
      >
        <view class="badge-icon-wrapper">
          <image v-if="badge.unlocked" class="badge-icon" :src="badge.icon" mode="aspectFit"></image>
          <text v-else class="badge-locked-icon">🔒</text>
        </view>
        <view class="badge-info">
          <text class="badge-name">{{ badge.name }}</text>
          <text class="badge-desc">{{ badge.description }}</text>
          <text v-if="badge.unlocked" class="badge-date">获得时间：{{ badge.unlockedAt }}</text>
          <text v-else class="badge-requirement">解锁条件：{{ badge.requirement }}</text>
        </view>
        <view v-if="badge.unlocked" class="badge-checkmark">✓</view>
      </view>
    </view>

    <!-- 8.2 使用EmptyState组件 -->
    <EmptyState 
      v-if="filteredBadges.length === 0"
      illustration="🏆"
      title="暂无徽章"
      description="完成任务即可获得徽章"
    />
  </view>
</template>

<script>
import { EmptyState } from '@/components/UI'

export default {
  components: {
    EmptyState
  },
  data() {
    return {
      pageLoaded: false,
      currentCategory: 'all',
      categories: [
        { key: 'all', name: '全部' },
        { key: 'patrol', name: '巡逻' },
        { key: 'household', name: '家庭' },
        { key: 'achievement', name: '成就' }
      ],
      badges: [
        {
          id: 1,
          name: '首次巡逻',
          description: '完成第一次孳生地上报',
          icon: 'https://picsum.photos/100/100?random=badge',
          category: 'patrol',
          unlocked: true,
          unlockedAt: '2024-01-15',
          requirement: ''
        },
        {
          id: 2,
          name: '巡逻达人',
          description: '完成10次孳生地上报',
          icon: 'https://picsum.photos/100/100?random=badge',
          category: 'patrol',
          unlocked: true,
          unlockedAt: '2024-02-20',
          requirement: ''
        },
        {
          id: 3,
          name: '家庭卫士',
          description: '完成家庭防线任务',
          icon: 'https://picsum.photos/100/100?random=badge',
          category: 'household',
          unlocked: false,
          unlockedAt: '',
          requirement: '完成5次家庭防线任务'
        },
        {
          id: 4,
          name: '清理专家',
          description: '完成50次孳生地清理',
          icon: 'https://picsum.photos/100/100?random=badge',
          category: 'achievement',
          unlocked: false,
          unlockedAt: '',
          requirement: '完成50次孳生地清理'
        },
        {
          id: 5,
          name: '社区英雄',
          description: '获得100积分',
          icon: 'https://picsum.photos/100/100?random=badge',
          category: 'achievement',
          unlocked: true,
          unlockedAt: '2024-03-10',
          requirement: ''
        }
      ]
    }
  },
  computed: {
    totalBadges() {
      return this.badges.length
    },
    unlockedBadges() {
      return this.badges.filter(b => b.unlocked).length
    },
    lockedBadges() {
      return this.badges.filter(b => !b.unlocked).length
    },
    filteredBadges() {
      if (this.currentCategory === 'all') {
        return this.badges
      }
      return this.badges.filter(b => b.category === this.currentCategory)
    }
  },
  onReady() {
    setTimeout(() => {
      this.pageLoaded = true
    }, 100)
  },
  methods: {
    switchCategory(key) {
      this.currentCategory = key
    },
    viewBadgeDetail(badge) {
      if (!badge.unlocked) {
        uni.showToast({
          title: badge.requirement,
          icon: 'none',
          duration: 2000
        })
        return
      }
      uni.showModal({
        title: badge.name,
        content: badge.description,
        showCancel: false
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
  background: linear-gradient(to bottom, $background-color 0%, $card-background 100%);
  // 底部安全区域适配 - 考虑TabBar高度
  padding-bottom: calc(120rpx + env(safe-area-inset-bottom));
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

.scale-in {
  animation: scaleIn 0.5s ease-out forwards;
  opacity: 0;
}

.top-header {
  background: $gradient-header;
  padding: $spacing-lg;
  padding-top: calc(var(--status-bar-height) + $spacing-lg);
  display: flex;
  justify-content: space-between;
  align-items: center;
  box-shadow: $shadow-green;
  position: relative;
  overflow: hidden;
}

.top-header::before {
  content: '';
  position: absolute;
  top: -50%;
  right: -20%;
  width: 400rpx;
  height: 400rpx;
  background: radial-gradient(circle, rgba(255, 255, 255, 0.15) 0%, transparent 70%);
  border-radius: 50%;
}

.header-title {
  @include heading(h1);
  color: $card-background;
  position: relative;
  z-index: 1;
}

.header-actions {
  display: flex;
  gap: $spacing-sm;
  position: relative;
  z-index: 1;
}

.action-icon {
  width: 50rpx;
  height: 50rpx;
  background: rgba(255, 255, 255, 0.2);
  border-radius: $radius-round;
  display: flex;
  align-items: center;
  justify-content: center;
  font-size: $font-size-body;
  color: $card-background;
  transition: all $transition-normal ease;

  &:active {
    background: rgba(255, 255, 255, 0.3);
    transform: scale(0.95);
  }
}

.badge-stats {
  display: flex;
  padding: $padding-card;
  gap: $spacing-md;
  background: $card-background;
  margin: $spacing-md;
  border-radius: $radius-lg;
  box-shadow: $shadow-card;
}

.stat-item {
  flex: 1;
  display: flex;
  flex-direction: column;
  align-items: center;
  gap: $spacing-xs;
  padding: $spacing-sm;
  border-radius: $radius-md;
  background: $gradient-card;
  transition: all $transition-normal ease;

  &:active {
    transform: translateY(-2rpx);
    box-shadow: $shadow-md;
  }
}

.stat-number {
  @include heading(h1);
  color: $primary-green;
}

.stat-label {
  font-size: $font-size-small;
  color: $text-secondary;
}

.badge-categories {
  display: flex;
  padding: 0 $spacing-md;
  gap: $spacing-sm;
  margin-bottom: $spacing-md;
  overflow-x: auto;
  
  &::-webkit-scrollbar {
    display: none;
  }
}

.category-tab {
  padding: $spacing-sm $padding-card;
  border-radius: $radius-xl;
  background: $card-background;
  font-size: $font-size-body;
  color: $text-secondary;
  border: 2rpx solid transparent;
  transition: all $transition-normal cubic-bezier(0.4, 0, 0.2, 1);
  box-shadow: $shadow-sm;
  cursor: pointer;
  white-space: nowrap;
  flex-shrink: 0;
}

.category-tab:active {
  transform: scale(0.95);
}

.category-tab.active {
  background: $gradient-primary;
  color: $card-background;
  border-color: $primary-green;
  box-shadow: $shadow-green;
  font-weight: $font-weight-medium;
}

.badge-list {
  padding: 0 $spacing-md;
}

.badge-item {
  background: $card-background;
  border-radius: $radius-lg;
  padding: $padding-card;
  margin-bottom: $spacing-sm;
  display: flex;
  align-items: center;
  gap: $spacing-md;
  box-shadow: $shadow-card;
  transition: all $transition-normal cubic-bezier(0.4, 0, 0.2, 1);
  cursor: pointer;
  position: relative;
  overflow: hidden;
}

.badge-item::before {
  content: '';
  position: absolute;
  top: 0;
  left: -100%;
  width: 100%;
  height: 100%;
  background: linear-gradient(90deg, transparent, rgba(124, 179, 66, 0.1), transparent);
  transition: left 0.5s;
}

.badge-item:active::before {
  left: 100%;
}

.badge-item:active {
  transform: translateY(-2rpx) scale(0.98);
  box-shadow: $shadow-md;
}

.badge-item.locked {
  opacity: 0.6;
  filter: grayscale(0.3);
}

.badge-icon-wrapper {
  width: 120rpx;
  height: 120rpx;
  border-radius: $radius-lg;
  background: linear-gradient(135deg, $background-green 0%, #F1F8E9 100%);
  display: flex;
  align-items: center;
  justify-content: center;
  flex-shrink: 0;
  transition: all $transition-normal cubic-bezier(0.4, 0, 0.2, 1);
  box-shadow: $shadow-sm;
}

.badge-item:active .badge-icon-wrapper {
  transform: scale(1.05) rotate(5deg);
  box-shadow: $shadow-green;
}

.badge-icon {
  width: 100rpx;
  height: 100rpx;
}

.badge-locked-icon {
  font-size: 60rpx;
  opacity: 0.5;
}

.badge-info {
  flex: 1;
  display: flex;
  flex-direction: column;
  gap: $spacing-xs;
}

.badge-name {
  @include heading(h3);
  font-size: $font-size-h3;
}

.badge-desc {
  font-size: $font-size-small;
  color: $text-secondary;
  line-height: $line-height-normal;
}

.badge-date {
  font-size: $font-size-mini;
  color: $text-disabled;
}

.badge-requirement {
  font-size: $font-size-mini;
  color: $warning-color;
  font-weight: $font-weight-medium;
}

.badge-checkmark {
  width: 56rpx;
  height: 56rpx;
  border-radius: $radius-round;
  background: $gradient-primary;
  color: $card-background;
  display: flex;
  align-items: center;
  justify-content: center;
  font-size: $font-size-h3;
  font-weight: $font-weight-bold;
  flex-shrink: 0;
  box-shadow: $shadow-green;
  transition: all $transition-normal cubic-bezier(0.4, 0, 0.2, 1);
}

.badge-item:active .badge-checkmark {
  transform: scale(1.1) rotate(15deg);
}

// Empty state now handled by EmptyState component
</style>

