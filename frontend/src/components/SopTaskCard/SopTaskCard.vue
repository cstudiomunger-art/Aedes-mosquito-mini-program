<template>
  <view class="sop-task-card">
    <view class="card-header">
      <text class="area-tag">{{ task.area }}</text>
      <text v-if="task.isCompletedToday" class="completed-badge">已完成</text>
    </view>
    <view class="card-content">
      <text class="task-title">{{ task.title }}</text>
      <text class="task-description">{{ task.description }}</text>
      <view class="task-footer">
        <text class="points-reward">+{{ task.pointsReward }}积分</text>
        <view class="action-buttons">
          <button 
            v-if="!task.isCompletedToday"
            class="action-btn check-in-btn"
            :loading="isLoading"
            @click="handleCheckIn"
          >
            签到
          </button>
          <button 
            v-if="!task.isCompletedToday"
            class="action-btn photo-btn"
            :loading="isLoading"
            @click="handleArPhoto"
          >
            AR拍照
          </button>
        </view>
      </view>
    </view>
  </view>
</template>

<script setup>
import { ref } from 'vue'

const props = defineProps({
  task: {
    type: Object,
    required: true
  }
})

const emit = defineEmits(['check-in', 'ar-photo'])

const isLoading = ref(false)

const handleCheckIn = () => {
  isLoading.value = true
  emit('check-in', props.task)
  setTimeout(() => {
    isLoading.value = false
  }, 1000)
}

const handleArPhoto = () => {
  isLoading.value = true
  emit('ar-photo', props.task)
  setTimeout(() => {
    isLoading.value = false
  }, 1000)
}
</script>

<style lang="scss" scoped>
@use '@/styles/_variables.scss' as *;
@use '@/styles/_mixins.scss' as *;

.sop-task-card {
  background: $card-background;
  border-radius: $radius-lg;
  padding: $padding-card;
  margin: $spacing-md;
  box-shadow: $shadow-card;
  transition: all $transition-normal cubic-bezier(0.4, 0, 0.2, 1);

  &:active {
    transform: translateY(-2rpx);
    box-shadow: $shadow-md;
  }

  .card-header {
    display: flex;
    justify-content: space-between;
    align-items: center;
    margin-bottom: $spacing-sm;

    .area-tag {
      background: $badge-success-bg;
      color: $badge-success-text;
      padding: $spacing-xs $spacing-sm;
      border-radius: $radius-md;
      font-size: $font-size-small;
      font-weight: $font-weight-medium;
    }

    .completed-badge {
      background: $gradient-primary;
      color: $card-background;
      padding: $spacing-xs $spacing-sm;
      border-radius: $radius-md;
      font-size: $font-size-small;
      font-weight: $font-weight-medium;
      box-shadow: $shadow-green;
    }
  }

  .card-content {
    .task-title {
      display: block;
      font-size: $font-size-lg;
      font-weight: $font-weight-bold;
      color: $text-primary;
      margin-bottom: $spacing-xs;
    }

    .task-description {
      display: block;
      font-size: $font-size-body;
      color: $text-secondary;
      line-height: $line-height-normal;
      margin-bottom: $spacing-md;
    }

    .task-footer {
      display: flex;
      justify-content: space-between;
      align-items: center;

      .points-reward {
        font-size: $font-size-body;
        color: $warning-color;
        font-weight: $font-weight-bold;
      }

      .action-buttons {
        display: flex;
        gap: $spacing-sm;

        .action-btn {
          padding: 12rpx $spacing-md;
          border-radius: $radius-lg;
          font-size: $font-size-body;
          border: none;
          min-height: $min-touch-target;
          transition: all $transition-normal cubic-bezier(0.4, 0, 0.2, 1);
          display: flex;
          align-items: center;
          justify-content: center;

          &.check-in-btn {
            background: $gradient-primary;
            color: $card-background;
            box-shadow: $shadow-green;

            &:active {
              transform: scale(0.96);
              box-shadow: $shadow-sm;
            }
          }

          &.photo-btn {
            background: $card-background;
            color: $primary-green;
            border: 2rpx solid $primary-green;

            &:active {
              background: $background-green;
            }
          }
        }
      }
    }
  }
}
</style>

