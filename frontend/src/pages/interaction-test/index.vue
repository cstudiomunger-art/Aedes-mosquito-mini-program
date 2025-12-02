<template>
  <view class="interaction-test-page">
    <!-- 页面头部 -->
    <view class="test-header">
      <text class="test-title">交互体验测试</text>
      <text class="test-subtitle">Interactive Experience Testing</text>
    </view>

    <!-- 测试操作按钮 -->
    <view class="test-actions">
      <button class="test-button" @click="runAllTests">运行所有测试</button>
      <button class="test-button secondary" @click="runButtonTests">按钮交互测试</button>
      <button class="test-button secondary" @click="runAnimationTests">动画效果测试</button>
    </view>

    <!-- 测试结果 -->
    <view v-if="testResults" class="test-results">
      <!-- 测试摘要 -->
      <view class="summary-card">
        <text class="summary-title">测试摘要</text>
        <view class="summary-stats">
          <view class="stat-item passed">
            <text class="stat-icon">✓</text>
            <text class="stat-value">{{ totalPassed }}</text>
            <text class="stat-label">通过</text>
          </view>
          <view class="stat-item failed">
            <text class="stat-icon">✗</text>
            <text class="stat-value">{{ totalFailed }}</text>
            <text class="stat-label">失败</text>
          </view>
          <view class="stat-item warning">
            <text class="stat-icon">⚠</text>
            <text class="stat-value">{{ totalWarnings }}</text>
            <text class="stat-label">警告</text>
          </view>
        </view>
      </view>

      <!-- 测试结果详情 -->
      <view 
        v-for="(category, key) in testResults.interaction" 
        :key="key"
        class="result-section"
      >
        <text class="section-title">{{ getCategoryName(key) }}</text>
        
        <view class="category-card">
          <!-- 通过的测试 -->
          <view v-if="category.passed.length > 0" class="test-group">
            <view 
              v-for="(test, index) in category.passed" 
              :key="'p-' + index"
              class="test-item passed"
            >
              <text class="test-icon">✓</text>
              <view class="test-content">
                <text class="test-name">{{ test.test }}</text>
                <text class="test-message">{{ test.message }}</text>
              </view>
            </view>
          </view>

          <!-- 失败的测试 -->
          <view v-if="category.failed.length > 0" class="test-group">
            <view 
              v-for="(test, index) in category.failed" 
              :key="'f-' + index"
              class="test-item failed"
            >
              <text class="test-icon">✗</text>
              <view class="test-content">
                <text class="test-name">{{ test.test }}</text>
                <text class="test-message">{{ test.message }}</text>
              </view>
            </view>
          </view>

          <!-- 警告 -->
          <view v-if="category.warnings.length > 0" class="test-group">
            <view 
              v-for="(test, index) in category.warnings" 
              :key="'w-' + index"
              class="test-item warning"
            >
              <text class="test-icon">⚠</text>
              <view class="test-content">
                <text class="test-name">{{ test.test }}</text>
                <text class="test-message">{{ test.message }}</text>
              </view>
            </view>
          </view>
        </view>
      </view>
    </view>

    <!-- 空状态 -->
    <view v-else class="empty-state">
      <text class="empty-icon">🎯</text>
      <text class="empty-text">点击上方按钮开始交互测试</text>
    </view>

    <!-- 交互演示区域 -->
    <view class="demo-section">
      <text class="demo-title">交互效果演示</text>
      
      <!-- 按钮演示 -->
      <view class="demo-group">
        <text class="demo-subtitle">按钮点击效果</text>
        <view class="button-demo">
          <button class="demo-btn primary" @click="showToast('主要按钮')">主要按钮</button>
          <button class="demo-btn secondary" @click="showToast('次要按钮')">次要按钮</button>
        </view>
      </view>

      <!-- 卡片演示 -->
      <view class="demo-group">
        <text class="demo-subtitle">卡片点击效果</text>
        <view class="card-demo" @click="showToast('卡片点击')">
          <text class="card-icon">📋</text>
          <view class="card-info">
            <text class="card-title">示例卡片</text>
            <text class="card-desc">点击查看交互效果</text>
          </view>
        </view>
      </view>

      <!-- 加载状态演示 -->
      <view class="demo-group">
        <text class="demo-subtitle">加载状态</text>
        <view class="loading-demo">
          <button class="demo-btn" @click="showLoading">显示加载</button>
          <button class="demo-btn" @click="showError">显示错误</button>
        </view>
      </view>
    </view>
  </view>
</template>

<script>
import {
  runCompleteInteractionTestSuite,
  testButtonInteractions,
  testPageTransitions
} from '@/utils/interactionTesting';

export default {
  name: 'InteractionTestPage',
  data() {
    return {
      testResults: null
    };
  },
  computed: {
    totalPassed() {
      if (!this.testResults || !this.testResults.interaction) return 0;
      let total = 0;
      Object.values(this.testResults.interaction).forEach(category => {
        total += category.passed.length;
      });
      return total;
    },
    totalFailed() {
      if (!this.testResults || !this.testResults.interaction) return 0;
      let total = 0;
      Object.values(this.testResults.interaction).forEach(category => {
        total += category.failed.length;
      });
      return total;
    },
    totalWarnings() {
      if (!this.testResults || !this.testResults.interaction) return 0;
      let total = 0;
      Object.values(this.testResults.interaction).forEach(category => {
        total += category.warnings.length;
      });
      return total;
    }
  },
  methods: {
    runAllTests() {
      uni.showLoading({ title: '运行测试中...' });
      
      setTimeout(() => {
        this.testResults = runCompleteInteractionTestSuite();
        uni.hideLoading();
        
        uni.showToast({
          title: '测试完成',
          icon: 'success'
        });
      }, 500);
    },
    runButtonTests() {
      uni.showLoading({ title: '运行测试中...' });
      
      setTimeout(() => {
        this.testResults = {
          interaction: {
            buttonInteractions: testButtonInteractions()
          }
        };
        uni.hideLoading();
        
        uni.showToast({
          title: '测试完成',
          icon: 'success'
        });
      }, 500);
    },
    runAnimationTests() {
      uni.showLoading({ title: '运行测试中...' });
      
      setTimeout(() => {
        this.testResults = {
          interaction: {
            pageTransitions: testPageTransitions()
          }
        };
        uni.hideLoading();
        
        uni.showToast({
          title: '测试完成',
          icon: 'success'
        });
      }, 500);
    },
    getCategoryName(key) {
      const names = {
        buttonInteractions: '按钮交互',
        cardInteractions: '卡片交互',
        pageTransitions: '页面过渡',
        loadingStates: '加载状态',
        errorDisplays: '错误提示',
        microInteractions: '微交互',
        animationPerformance: '动画性能'
      };
      return names[key] || key;
    },
    showToast(message) {
      uni.showToast({
        title: message,
        icon: 'success',
        duration: 1500
      });
    },
    showLoading() {
      uni.showLoading({
        title: '加载中...'
      });
      
      setTimeout(() => {
        uni.hideLoading();
        uni.showToast({
          title: '加载完成',
          icon: 'success'
        });
      }, 2000);
    },
    showError() {
      uni.showToast({
        title: '操作失败',
        icon: 'error',
        duration: 2000
      });
    }
  }
};
</script>

<style lang="scss" scoped>
@use '@/styles/_variables.scss' as *;

.interaction-test-page {
  min-height: 100vh;
  background: $background-color;
  padding: $spacing-md;
  padding-bottom: 120rpx;
}

.test-header {
  background: $gradient-header;
  padding: $spacing-xl $spacing-lg;
  border-radius: $radius-lg;
  margin-bottom: $spacing-md;
  
  .test-title {
    display: block;
    font-size: $font-size-h2;
    font-weight: $font-weight-bold;
    color: #FFFFFF;
    margin-bottom: $spacing-xs;
  }
  
  .test-subtitle {
    display: block;
    font-size: $font-size-small;
    color: rgba(255, 255, 255, 0.9);
  }
}

.test-actions {
  display: flex;
  flex-direction: column;
  gap: $spacing-sm;
  margin-bottom: $spacing-lg;
  
  .test-button {
    background: $gradient-primary;
    color: #FFFFFF;
    border: none;
    border-radius: $radius-lg;
    padding: $spacing-md;
    font-size: $font-size-body;
    font-weight: $font-weight-medium;
    transition: all 0.3s ease;
    
    &:active {
      transform: scale(0.96);
      opacity: 0.9;
    }
    
    &.secondary {
      background: #FFFFFF;
      color: $primary-green;
      border: 2rpx solid $primary-green;
      
      &:active {
        background: $background-green;
      }
    }
  }
}

.summary-card {
  background: #FFFFFF;
  border-radius: $radius-lg;
  padding: $spacing-lg;
  margin-bottom: $spacing-md;
  box-shadow: $shadow-card;
  
  .summary-title {
    display: block;
    font-size: $font-size-h3;
    font-weight: $font-weight-bold;
    color: $text-primary;
    margin-bottom: $spacing-md;
  }
  
  .summary-stats {
    display: flex;
    justify-content: space-around;
    
    .stat-item {
      display: flex;
      flex-direction: column;
      align-items: center;
      gap: $spacing-xs;
      
      .stat-icon {
        font-size: 48rpx;
      }
      
      .stat-value {
        font-size: $font-size-h2;
        font-weight: $font-weight-bold;
      }
      
      .stat-label {
        font-size: $font-size-small;
        color: $text-secondary;
      }
      
      &.passed {
        .stat-icon, .stat-value {
          color: $success-color;
        }
      }
      
      &.failed {
        .stat-icon, .stat-value {
          color: $error-color;
        }
      }
      
      &.warning {
        .stat-icon, .stat-value {
          color: $warning-color;
        }
      }
    }
  }
}

.result-section {
  margin-bottom: $spacing-md;
  
  .section-title {
    display: block;
    font-size: $font-size-body;
    font-weight: $font-weight-bold;
    color: $text-primary;
    margin-bottom: $spacing-sm;
    padding-left: $spacing-xs;
  }
}

.category-card {
  background: #FFFFFF;
  border-radius: $radius-lg;
  padding: $spacing-lg;
  box-shadow: $shadow-card;
}

.test-group {
  margin-bottom: $spacing-sm;
  
  &:last-child {
    margin-bottom: 0;
  }
}

.test-item {
  display: flex;
  align-items: flex-start;
  padding: $spacing-sm;
  margin-bottom: $spacing-xs;
  border-radius: $radius-sm;
  
  &:last-child {
    margin-bottom: 0;
  }
  
  .test-icon {
    font-size: 32rpx;
    margin-right: $spacing-sm;
    flex-shrink: 0;
  }
  
  .test-content {
    flex: 1;
    display: flex;
    flex-direction: column;
    gap: 4rpx;
    
    .test-name {
      font-size: $font-size-small;
      font-weight: $font-weight-medium;
      color: $text-primary;
    }
    
    .test-message {
      font-size: $font-size-mini;
      color: $text-secondary;
      line-height: $line-height-normal;
    }
  }
  
  &.passed {
    background: rgba(76, 175, 80, 0.1);
    
    .test-icon {
      color: $success-color;
    }
  }
  
  &.failed {
    background: rgba(239, 83, 80, 0.1);
    
    .test-icon {
      color: $error-color;
    }
  }
  
  &.warning {
    background: rgba(255, 167, 38, 0.1);
    
    .test-icon {
      color: $warning-color;
    }
  }
}

.empty-state {
  display: flex;
  flex-direction: column;
  align-items: center;
  justify-content: center;
  padding: $spacing-xxl;
  background: #FFFFFF;
  border-radius: $radius-lg;
  margin-bottom: $spacing-lg;
  
  .empty-icon {
    font-size: 120rpx;
    margin-bottom: $spacing-md;
    opacity: 0.5;
  }
  
  .empty-text {
    font-size: $font-size-body;
    color: $text-secondary;
  }
}

.demo-section {
  background: #FFFFFF;
  border-radius: $radius-lg;
  padding: $spacing-lg;
  box-shadow: $shadow-card;
  
  .demo-title {
    display: block;
    font-size: $font-size-h3;
    font-weight: $font-weight-bold;
    color: $text-primary;
    margin-bottom: $spacing-lg;
  }
}

.demo-group {
  margin-bottom: $spacing-lg;
  
  &:last-child {
    margin-bottom: 0;
  }
  
  .demo-subtitle {
    display: block;
    font-size: $font-size-body;
    font-weight: $font-weight-medium;
    color: $text-secondary;
    margin-bottom: $spacing-md;
  }
}

.button-demo {
  display: flex;
  gap: $spacing-md;
  
  .demo-btn {
    flex: 1;
    border-radius: $radius-lg;
    padding: $spacing-md;
    font-size: $font-size-body;
    font-weight: $font-weight-medium;
    border: none;
    transition: all 0.3s ease;
    
    &.primary {
      background: $gradient-primary;
      color: #FFFFFF;
      box-shadow: $shadow-green;
      
      &:active {
        transform: scale(0.96);
        box-shadow: $shadow-sm;
      }
    }
    
    &.secondary {
      background: #FFFFFF;
      color: $primary-green;
      border: 2rpx solid $primary-green;
      
      &:active {
        background: $background-green;
      }
    }
  }
}

.card-demo {
  background: #FFFFFF;
  border: 2rpx solid $divider-color;
  border-radius: $radius-lg;
  padding: $spacing-lg;
  display: flex;
  align-items: center;
  gap: $spacing-md;
  transition: all 0.3s ease;
  
  &:active {
    background: $background-green;
    border-color: $primary-green;
    transform: scale(0.98);
  }
  
  .card-icon {
    font-size: 64rpx;
  }
  
  .card-info {
    flex: 1;
    display: flex;
    flex-direction: column;
    gap: $spacing-xs;
    
    .card-title {
      font-size: $font-size-body;
      font-weight: $font-weight-bold;
      color: $text-primary;
    }
    
    .card-desc {
      font-size: $font-size-small;
      color: $text-secondary;
    }
  }
}

.loading-demo {
  display: flex;
  gap: $spacing-md;
  
  .demo-btn {
    flex: 1;
    background: $gradient-primary;
    color: #FFFFFF;
    border: none;
    border-radius: $radius-lg;
    padding: $spacing-md;
    font-size: $font-size-body;
    font-weight: $font-weight-medium;
    transition: all 0.3s ease;
    
    &:active {
      transform: scale(0.96);
      opacity: 0.9;
    }
  }
}
</style>
