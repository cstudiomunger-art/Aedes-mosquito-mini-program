<template>
  <view class="container">
    <PageHeader title="关于我们" subtitle="了解伊蚊清剿队" illustration="ℹ️" />
    
    <view class="content-area">
      <view class="logo-section">
        <view class="logo-box">
          <text class="logo-emoji">🦟</text>
        </view>
        <text class="app-name">伊蚊清剿队</text>
        <text class="app-version">Version 1.0.0</text>
      </view>

      <view class="info-card">
        <view class="info-item">
          <text class="label">开发团队</text>
          <text class="value">Google DeepMind</text>
        </view>
        <view class="info-item">
          <text class="label">联系邮箱</text>
          <text class="value">contact@aedes.com</text>
        </view>
        <view class="info-item">
          <text class="label">官方网站</text>
          <text class="value">www.aedes-squad.com</text>
        </view>
      </view>

      <view class="link-list">
        <view class="link-item">
          <text>用户协议</text>
          <text class="arrow">›</text>
        </view>
        <view class="link-item">
          <text>隐私政策</text>
          <text class="arrow">›</text>
        </view>
      </view>
      
      <view class="copyright">
        <text>Copyright © 2025 Aedes Squad. All Rights Reserved.</text>
      </view>
    </view>
  </view>
</template>

<script>
import { PageHeader } from '@/components/UI'

export default {
  components: {
    PageHeader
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
  display: flex;
  flex-direction: column;
  align-items: center;
}

.logo-section {
  display: flex;
  flex-direction: column;
  align-items: center;
  margin: $spacing-xl 0;

  .logo-box {
    width: 160rpx;
    height: 160rpx;
    background: #fff;
    border-radius: 40rpx;
    display: flex;
    align-items: center;
    justify-content: center;
    box-shadow: $shadow-card;
    margin-bottom: $spacing-md;

    .logo-emoji {
      font-size: 80rpx;
    }
  }

  .app-name {
    font-size: $font-size-h2;
    font-weight: bold;
    color: $text-primary;
    margin-bottom: $spacing-xs;
  }

  .app-version {
    font-size: $font-size-small;
    color: $text-secondary;
  }
}

.info-card {
  width: 100%;
  background: $card-background;
  border-radius: $radius-lg;
  padding: $spacing-md;
  margin-bottom: $spacing-lg;
  box-shadow: $shadow-sm;

  .info-item {
    display: flex;
    justify-content: space-between;
    padding: $spacing-sm 0;
    border-bottom: 1rpx solid $background-color;

    &:last-child {
      border-bottom: none;
    }

    .label {
      color: $text-secondary;
    }

    .value {
      color: $text-primary;
      font-weight: 500;
    }
  }
}

.link-list {
  width: 100%;
  background: $card-background;
  border-radius: $radius-lg;
  overflow: hidden;
  box-shadow: $shadow-sm;
  margin-bottom: $spacing-xl;

  .link-item {
    display: flex;
    justify-content: space-between;
    align-items: center;
    padding: $spacing-md;
    border-bottom: 1rpx solid $background-color;

    &:last-child {
      border-bottom: none;
    }

    &:active {
      background: $background-color;
    }

    .arrow {
      color: $text-disabled;
      font-size: 32rpx;
    }
  }
}

.copyright {
  margin-top: auto;
  padding: $spacing-lg 0;
  
  text {
    font-size: $font-size-mini;
    color: $text-disabled;
  }
}
</style>
