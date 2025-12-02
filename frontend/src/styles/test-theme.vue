<template>
  <view class="theme-test">
    <view class="test-header">
      <text class="test-title">主题系统测试</text>
    </view>
    
    <view class="test-section">
      <view class="test-card">
        <text class="card-title">测试卡片</text>
        <text class="card-content">这是一个使用新主题系统的测试卡片</text>
      </view>
      
      <button class="test-btn-primary">主要按钮</button>
      <button class="test-btn-secondary">次要按钮</button>
    </view>
  </view>
</template>

<script>
export default {
  name: 'ThemeTest'
}
</script>

<style lang="scss" scoped>
// 引入主题系统
@import '@/styles/index.scss';

.theme-test {
  min-height: 100vh;
  background: $background-color;
}

.test-header {
  @include page-header;
  
  .test-title {
    font-size: $font-size-h1;
    font-weight: $font-weight-bold;
  }
}

.test-section {
  padding: $spacing-md;
}

.test-card {
  @include card;
  margin-bottom: $spacing-md;
  
  .card-title {
    @include heading(h3);
    margin-bottom: $spacing-sm;
  }
  
  .card-content {
    font-size: $font-size-body;
    color: $text-secondary;
  }
}

.test-btn-primary {
  @include btn-primary;
  width: 100%;
  margin-bottom: $spacing-sm;
}

.test-btn-secondary {
  @include btn-secondary;
  width: 100%;
}
</style>
