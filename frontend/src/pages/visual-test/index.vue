<template>
  <view class="test-page">
    <view class="test-header">
      <text class="test-title">视觉一致性和可访问性测试</text>
      <text class="test-subtitle">Visual Consistency & Accessibility Testing</text>
    </view>

    <view class="test-actions">
      <button class="test-button" @click="runAllTests">运行所有测试</button>
      <button class="test-button secondary" @click="runVisualTests">仅视觉一致性</button>
      <button class="test-button secondary" @click="runA11yTests">仅可访问性</button>
    </view>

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

      <!-- 视觉一致性测试结果 -->
      <view v-if="testResults.visual" class="result-section">
        <text class="section-title">视觉一致性测试</text>
        
        <view 
          v-for="(category, key) in testResults.visual" 
          :key="key"
          class="category-card"
        >
          <text class="category-title">{{ getCategoryName(key) }}</text>
          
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

      <!-- 可访问性测试结果 -->
      <view v-if="testResults.accessibility" class="result-section">
        <text class="section-title">可访问性测试</text>
        
        <view 
          v-for="(category, key) in testResults.accessibility" 
          :key="key"
          class="category-card"
        >
          <text class="category-title">{{ getCategoryName(key) }}</text>
          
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

    <view v-else class="empty-state">
      <text class="empty-icon">📋</text>
      <text class="empty-text">点击上方按钮开始测试</text>
    </view>
  </view>
</template>

<script>
import {
  runCompleteTestSuite,
  runVisualConsistencyTests,
  runAccessibilityTests
} from '@/utils/visualTesting';

export default {
  name: 'VisualTestPage',
  data() {
    return {
      testResults: null
    };
  },
  computed: {
    totalPassed() {
      if (!this.testResults) return 0;
      let total = 0;
      
      if (this.testResults.visual) {
        Object.values(this.testResults.visual).forEach(category => {
          total += category.passed.length;
        });
      }
      
      if (this.testResults.accessibility) {
        Object.values(this.testResults.accessibility).forEach(category => {
          total += category.passed.length;
        });
      }
      
      return total;
    },
    totalFailed() {
      if (!this.testResults) return 0;
      let total = 0;
      
      if (this.testResults.visual) {
        Object.values(this.testResults.visual).forEach(category => {
          total += category.failed.length;
        });
      }
      
      if (this.testResults.accessibility) {
        Object.values(this.testResults.accessibility).forEach(category => {
          total += category.failed.length;
        });
      }
      
      return total;
    },
    totalWarnings() {
      if (!this.testResults) return 0;
      let total = 0;
      
      if (this.testResults.visual) {
        Object.values(this.testResults.visual).forEach(category => {
          total += category.warnings.length;
        });
      }
      
      if (this.testResults.accessibility) {
        Object.values(this.testResults.accessibility).forEach(category => {
          total += category.warnings.length;
        });
      }
      
      return total;
    }
  },
  methods: {
    runAllTests() {
      uni.showLoading({ title: '运行测试中...' });
      
      setTimeout(() => {
        this.testResults = runCompleteTestSuite();
        uni.hideLoading();
        
        uni.showToast({
          title: '测试完成',
          icon: 'success'
        });
      }, 500);
    },
    runVisualTests() {
      uni.showLoading({ title: '运行测试中...' });
      
      setTimeout(() => {
        this.testResults = {
          visual: runVisualConsistencyTests(),
          accessibility: null
        };
        uni.hideLoading();
        
        uni.showToast({
          title: '测试完成',
          icon: 'success'
        });
      }, 500);
    },
    runA11yTests() {
      uni.showLoading({ title: '运行测试中...' });
      
      setTimeout(() => {
        this.testResults = {
          visual: null,
          accessibility: runAccessibilityTests()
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
        colorSystem: '色彩系统',
        typography: '字体系统',
        spacing: '间距系统',
        borderRadius: '圆角系统',
        shadows: '阴影系统',
        colorContrast: '颜色对比度',
        touchTargets: '可点击区域',
        textReadability: '文字可读性'
      };
      return names[key] || key;
    }
  }
};
</script>

<style lang="scss" scoped>
@use '@/styles/_variables.scss' as *;

.test-page {
  min-height: 100vh;
  background: $background-color;
  padding: $spacing-md;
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
    
    &.secondary {
      background: #FFFFFF;
      color: $primary-green;
      border: 2rpx solid $primary-green;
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
  margin-bottom: $spacing-lg;
  
  .section-title {
    display: block;
    font-size: $font-size-h3;
    font-weight: $font-weight-bold;
    color: $text-primary;
    margin-bottom: $spacing-md;
  }
}

.category-card {
  background: #FFFFFF;
  border-radius: $radius-lg;
  padding: $spacing-lg;
  margin-bottom: $spacing-md;
  box-shadow: $shadow-card;
  
  .category-title {
    display: block;
    font-size: $font-size-body;
    font-weight: $font-weight-bold;
    color: $primary-green;
    margin-bottom: $spacing-md;
  }
}

.test-group {
  margin-bottom: $spacing-sm;
}

.test-item {
  display: flex;
  align-items: flex-start;
  padding: $spacing-sm;
  margin-bottom: $spacing-xs;
  border-radius: $radius-sm;
  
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
</style>
