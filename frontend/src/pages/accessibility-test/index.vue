<template>
  <view class="accessibility-test-page">
    <!-- 页面头部 -->
    <view class="page-header">
      <text class="header-title">可访问性测试</text>
      <text class="header-subtitle">Accessibility Testing</text>
    </view>
    
    <!-- 测试概览 -->
    <view class="test-summary">
      <view class="summary-card">
        <text class="summary-label">总测试数</text>
        <text class="summary-value">{{ testResults.summary.total }}</text>
      </view>
      <view class="summary-card success">
        <text class="summary-label">通过</text>
        <text class="summary-value">{{ testResults.summary.passed }}</text>
      </view>
      <view class="summary-card error">
        <text class="summary-label">失败</text>
        <text class="summary-value">{{ testResults.summary.failed }}</text>
      </view>
      <view class="summary-card info">
        <text class="summary-label">通过率</text>
        <text class="summary-value">{{ testResults.summary.passRate }}%</text>
      </view>
    </view>
    
    <!-- 测试分类 -->
    <view class="test-sections">
      <!-- 颜色对比度测试 -->
      <view class="test-section">
        <view class="section-header" @click="toggleSection('contrast')">
          <text class="section-title">
            1. 颜色对比度测试 (WCAG)
          </text>
          <text class="section-badge" :class="{ success: testResults.colorContrast.failed === 0 }">
            {{ testResults.colorContrast.passed }}/{{ testResults.colorContrast.total }}
          </text>
          <text class="section-arrow">{{ expandedSections.contrast ? '▼' : '▶' }}</text>
        </view>
        
        <view v-if="expandedSections.contrast" class="section-content">
          <view 
            v-for="(test, index) in testResults.colorContrast.results" 
            :key="index"
            class="test-item"
            :class="{ passed: test.passes, failed: !test.passes }"
          >
            <view class="test-header">
              <text class="test-status">{{ test.passes ? '✅' : '❌' }}</text>
              <text class="test-name">{{ test.name }}</text>
            </view>
            <view class="test-details">
              <view class="detail-row">
                <text class="detail-label">组件:</text>
                <text class="detail-value">{{ test.component }}</text>
              </view>
              <view class="detail-row">
                <view class="color-preview">
                  <view class="color-box" :style="{ backgroundColor: test.foreground }"></view>
                  <text class="color-code">{{ test.foreground }}</text>
                </view>
                <text class="detail-separator">on</text>
                <view class="color-preview">
                  <view class="color-box" :style="{ backgroundColor: test.background }"></view>
                  <text class="color-code">{{ test.background }}</text>
                </view>
              </view>
              <view class="detail-row">
                <text class="detail-label">对比度:</text>
                <text class="detail-value" :class="{ success: test.passes, error: !test.passes }">
                  {{ test.ratio }}:1
                </text>
                <text class="detail-label">(要求: {{ test.required }}:1)</text>
              </view>
              <view class="detail-row">
                <text class="detail-label">标准:</text>
                <text class="detail-value">WCAG {{ test.level }} {{ test.size === 'large' ? '大文字' : '普通文字' }}</text>
              </view>
            </view>
          </view>
        </view>
      </view>
      
      <!-- 可点击区域测试 -->
      <view class="test-section">
        <view class="section-header" @click="toggleSection('touch')">
          <text class="section-title">
            2. 可点击区域测试 (最小88rpx)
          </text>
          <text class="section-badge" :class="{ success: testResults.touchTargets.failed === 0 }">
            {{ testResults.touchTargets.passed }}/{{ testResults.touchTargets.total }}
          </text>
          <text class="section-arrow">{{ expandedSections.touch ? '▼' : '▶' }}</text>
        </view>
        
        <view v-if="expandedSections.touch" class="section-content">
          <view 
            v-for="(test, index) in testResults.touchTargets.results" 
            :key="index"
            class="test-item"
            :class="{ passed: test.passes, failed: !test.passes }"
          >
            <view class="test-header">
              <text class="test-status">{{ test.passes ? '✅' : '❌' }}</text>
              <text class="test-name">{{ test.name }}</text>
            </view>
            <view class="test-details">
              <view class="detail-row">
                <text class="detail-label">组件:</text>
                <text class="detail-value">{{ test.component }}</text>
              </view>
              <view class="detail-row">
                <text class="detail-label">描述:</text>
                <text class="detail-value">{{ test.description }}</text>
              </view>
              <view class="detail-row">
                <text class="detail-label">实际尺寸:</text>
                <text class="detail-value" :class="{ success: test.passes }">
                  {{ test.actualWidth }}rpx × {{ test.actualHeight }}rpx
                </text>
              </view>
              <view class="detail-row">
                <text class="detail-label">最小要求:</text>
                <text class="detail-value">
                  {{ test.minWidth }}rpx × {{ test.minHeight }}rpx
                </text>
              </view>
              <view class="detail-row">
                <text class="detail-label">检查:</text>
                <text class="detail-value">
                  高度 {{ test.heightPasses ? '✓' : '✗' }} | 宽度 {{ test.widthPasses ? '✓' : '✗' }}
                </text>
              </view>
            </view>
          </view>
        </view>
      </view>
      
      <!-- 文字可读性测试 -->
      <view class="test-section">
        <view class="section-header" @click="toggleSection('readability')">
          <text class="section-title">
            3. 文字可读性测试
          </text>
          <text class="section-badge" :class="{ success: testResults.textReadability.failed === 0 }">
            {{ testResults.textReadability.passed }}/{{ testResults.textReadability.total }}
          </text>
          <text class="section-arrow">{{ expandedSections.readability ? '▼' : '▶' }}</text>
        </view>
        
        <view v-if="expandedSections.readability" class="section-content">
          <view 
            v-for="(test, index) in testResults.textReadability.results" 
            :key="index"
            class="test-item"
            :class="{ passed: test.passes, failed: !test.passes }"
          >
            <view class="test-header">
              <text class="test-status">{{ test.passes ? '✅' : '❌' }}</text>
              <text class="test-name">{{ test.name }}</text>
            </view>
            <view class="test-details">
              <view class="detail-row">
                <text class="detail-label">组件:</text>
                <text class="detail-value">{{ test.component }}</text>
              </view>
              <view class="detail-row">
                <text class="detail-label">字体大小:</text>
                <text class="detail-value" :class="{ success: test.fontSizePasses }">
                  {{ test.fontSize }}rpx
                </text>
                <text class="detail-label">(最小: {{ test.minFontSize }}rpx)</text>
                <text class="check-mark">{{ test.fontSizePasses ? '✓' : '✗' }}</text>
              </view>
              <view class="detail-row">
                <text class="detail-label">行高:</text>
                <text class="detail-value" :class="{ success: test.lineHeightPasses }">
                  {{ test.lineHeight }}
                </text>
                <text class="detail-label">(最小: {{ test.minLineHeight }})</text>
                <text class="check-mark">{{ test.lineHeightPasses ? '✓' : '✗' }}</text>
              </view>
              <view class="detail-row">
                <text class="detail-label">字重:</text>
                <text class="detail-value">{{ test.fontWeight }}</text>
              </view>
            </view>
          </view>
        </view>
      </view>
    </view>
    
    <!-- 操作按钮 -->
    <view class="action-buttons">
      <button class="btn-primary" @click="exportReport">导出报告</button>
      <button class="btn-secondary" @click="runTests">重新测试</button>
    </view>
  </view>
</template>

<script>
import { runAccessibilityTests, generateAccessibilityReport } from '@/utils/accessibilityTesting';

export default {
  name: 'AccessibilityTest',
  data() {
    return {
      testResults: {
        summary: {
          total: 0,
          passed: 0,
          failed: 0,
          passRate: '0'
        },
        colorContrast: {
          total: 0,
          passed: 0,
          failed: 0,
          results: []
        },
        touchTargets: {
          total: 0,
          passed: 0,
          failed: 0,
          results: []
        },
        textReadability: {
          total: 0,
          passed: 0,
          failed: 0,
          results: []
        }
      },
      expandedSections: {
        contrast: true,
        touch: true,
        readability: true
      }
    };
  },
  
  onLoad() {
    this.runTests();
  },
  
  methods: {
    // 运行测试
    runTests() {
      uni.showLoading({
        title: '运行测试中...'
      });
      
      setTimeout(() => {
        this.testResults = runAccessibilityTests();
        uni.hideLoading();
        
        uni.showToast({
          title: '测试完成',
          icon: 'success'
        });
      }, 500);
    },
    
    // 切换分类展开/收起
    toggleSection(section) {
      this.expandedSections[section] = !this.expandedSections[section];
    },
    
    // 导出报告
    exportReport() {
      const report = generateAccessibilityReport(this.testResults);
      
      // 在小程序中，我们可以显示报告或复制到剪贴板
      uni.showModal({
        title: '测试报告',
        content: '报告已生成，查看控制台获取完整报告',
        confirmText: '复制摘要',
        success: (res) => {
          if (res.confirm) {
            const summary = `可访问性测试结果\n总计: ${this.testResults.summary.total}\n通过: ${this.testResults.summary.passed}\n失败: ${this.testResults.summary.failed}\n通过率: ${this.testResults.summary.passRate}%`;
            
            uni.setClipboardData({
              data: summary,
              success: () => {
                uni.showToast({
                  title: '已复制到剪贴板',
                  icon: 'success'
                });
              }
            });
          }
        }
      });
      
      console.log('=== 可访问性测试报告 ===');
      console.log(report);
    }
  }
};
</script>

<style lang="scss" scoped>
@use '@/styles/_variables.scss' as *;

.accessibility-test-page {
  min-height: 100vh;
  background: $background-color;
  padding-bottom: 200rpx;
}

.page-header {
  background: $gradient-header;
  padding: $spacing-lg;
  padding-top: calc(var(--status-bar-height) + 32rpx);
  color: #FFFFFF;
  
  .header-title {
    display: block;
    font-size: $font-size-h1;
    font-weight: $font-weight-bold;
    margin-bottom: $spacing-xs;
  }
  
  .header-subtitle {
    display: block;
    font-size: $font-size-body;
    opacity: 0.9;
  }
}

.test-summary {
  display: grid;
  grid-template-columns: repeat(2, 1fr);
  gap: $spacing-md;
  padding: $spacing-lg;
  
  .summary-card {
    background: $card-background;
    border-radius: $radius-lg;
    padding: $spacing-lg;
    text-align: center;
    box-shadow: $shadow-card;
    border-left: 4rpx solid $primary-green;
    
    &.success {
      border-left-color: $success-color;
    }
    
    &.error {
      border-left-color: $error-color;
    }
    
    &.info {
      border-left-color: $info-color;
    }
    
    .summary-label {
      display: block;
      font-size: $font-size-small;
      color: $text-secondary;
      margin-bottom: $spacing-xs;
    }
    
    .summary-value {
      display: block;
      font-size: $font-size-h2;
      font-weight: $font-weight-bold;
      color: $text-primary;
    }
  }
}

.test-sections {
  padding: 0 $spacing-lg $spacing-lg;
}

.test-section {
  background: $card-background;
  border-radius: $radius-lg;
  margin-bottom: $spacing-md;
  overflow: hidden;
  box-shadow: $shadow-card;
  
  .section-header {
    display: flex;
    align-items: center;
    padding: $spacing-lg;
    background: linear-gradient(to right, #F9FFF9 0%, #FFFFFF 100%);
    border-bottom: 1rpx solid $divider-color;
    cursor: pointer;
    
    .section-title {
      flex: 1;
      font-size: $font-size-h3;
      font-weight: $font-weight-bold;
      color: $text-primary;
    }
    
    .section-badge {
      padding: 8rpx 16rpx;
      border-radius: $radius-md;
      font-size: $font-size-small;
      font-weight: $font-weight-medium;
      background: $background-green;
      color: $primary-green;
      margin-right: $spacing-sm;
      
      &.success {
        background: $badge-success-bg;
        color: $badge-success-text;
      }
    }
    
    .section-arrow {
      font-size: $font-size-small;
      color: $text-secondary;
    }
  }
  
  .section-content {
    padding: $spacing-md;
  }
}

.test-item {
  background: #FAFAFA;
  border-radius: $radius-md;
  padding: $spacing-md;
  margin-bottom: $spacing-md;
  border-left: 4rpx solid $divider-color;
  
  &.passed {
    border-left-color: $success-color;
    background: #F9FFF9;
  }
  
  &.failed {
    border-left-color: $error-color;
    background: #FFF5F5;
  }
  
  &:last-child {
    margin-bottom: 0;
  }
  
  .test-header {
    display: flex;
    align-items: center;
    margin-bottom: $spacing-sm;
    
    .test-status {
      font-size: 32rpx;
      margin-right: $spacing-sm;
    }
    
    .test-name {
      flex: 1;
      font-size: $font-size-body;
      font-weight: $font-weight-medium;
      color: $text-primary;
    }
  }
  
  .test-details {
    .detail-row {
      display: flex;
      align-items: center;
      margin-bottom: $spacing-xs;
      flex-wrap: wrap;
      
      &:last-child {
        margin-bottom: 0;
      }
      
      .detail-label {
        font-size: $font-size-small;
        color: $text-secondary;
        margin-right: $spacing-xs;
      }
      
      .detail-value {
        font-size: $font-size-small;
        color: $text-primary;
        font-weight: $font-weight-medium;
        
        &.success {
          color: $success-color;
        }
        
        &.error {
          color: $error-color;
        }
      }
      
      .detail-separator {
        font-size: $font-size-small;
        color: $text-secondary;
        margin: 0 $spacing-xs;
      }
      
      .check-mark {
        font-size: $font-size-body;
        margin-left: $spacing-xs;
      }
      
      .color-preview {
        display: flex;
        align-items: center;
        gap: $spacing-xs;
        
        .color-box {
          width: 48rpx;
          height: 48rpx;
          border-radius: $radius-sm;
          border: 1rpx solid $divider-color;
        }
        
        .color-code {
          font-size: $font-size-mini;
          color: $text-secondary;
          font-family: monospace;
        }
      }
    }
  }
}

.action-buttons {
  position: fixed;
  bottom: 0;
  left: 0;
  right: 0;
  padding: $spacing-lg;
  background: $card-background;
  box-shadow: 0 -2rpx 8rpx rgba(0, 0, 0, 0.05);
  display: flex;
  gap: $spacing-md;
  padding-bottom: calc(env(safe-area-inset-bottom) + 32rpx);
  
  button {
    flex: 1;
    height: 88rpx;
    border-radius: $radius-lg;
    font-size: $font-size-body;
    font-weight: $font-weight-medium;
    border: none;
  }
  
  .btn-primary {
    background: $gradient-primary;
    color: #FFFFFF;
    
    &:active {
      opacity: 0.8;
    }
  }
  
  .btn-secondary {
    background: #FFFFFF;
    color: $primary-green;
    border: 2rpx solid $primary-green;
    
    &:active {
      background: $background-green;
    }
  }
}
</style>
