<template>
  <view class="demo-page">
    <PageHeader 
      title="UI组件演示" 
      subtitle="查看所有基础UI组件"
    />
    
    <view class="demo-content">
      <!-- 按钮组件演示 -->
      <view class="demo-section">
        <view class="section-title">按钮组件 (Button)</view>
        <view class="button-group">
          <Button type="primary" @click="showToast('主要按钮')">
            主要按钮
          </Button>
          <Button type="secondary" @click="showToast('次要按钮')">
            次要按钮
          </Button>
          <Button type="primary" block>
            块级按钮
          </Button>
          <Button type="primary" disabled>
            禁用按钮
          </Button>
        </view>
      </view>
      
      <!-- 信息卡片演示 -->
      <view class="demo-section">
        <view class="section-title">信息卡片 (InfoCard)</view>
        <InfoCard 
          title="巡逻任务" 
          @click="showToast('点击了信息卡片')"
        >
          <text class="card-text">今日已完成3个巡逻点，继续加油！</text>
        </InfoCard>
        
        <InfoCard title="家庭防线">
          <text class="card-text">本周完成5个家庭任务</text>
        </InfoCard>
      </view>
      
      <!-- 功能卡片演示 -->
      <view class="demo-section">
        <view class="section-title">功能卡片 (FeatureCard)</view>
        <view class="feature-grid">
          <FeatureCard
            title="巡逻打卡"
            description="记录巡逻轨迹"
            @click="showToast('巡逻打卡')"
          >
            <view slot="icon" class="demo-icon">🚶</view>
          </FeatureCard>
          
          <FeatureCard
            title="家庭防线"
            description="管理家庭任务"
            @click="showToast('家庭防线')"
          >
            <view slot="icon" class="demo-icon">🏠</view>
          </FeatureCard>
        </view>
      </view>
      
      <!-- 状态徽章演示 -->
      <view class="demo-section">
        <view class="section-title">状态徽章 (StatusBadge)</view>
        <view class="badge-group">
          <StatusBadge type="success" text="已完成" />
          <StatusBadge type="warning" text="待审核" />
          <StatusBadge type="info" text="进行中" />
          <StatusBadge type="pending" text="待处理" />
        </view>
      </view>
      
      <!-- Toast 演示 -->
      <view class="demo-section">
        <view class="section-title">Toast 提示 (Toast)</view>
        <view class="button-group">
          <Button type="primary" @click="handleToastSuccess">
            显示成功提示
          </Button>
          <Button type="primary" @click="handleToastError">
            显示错误提示
          </Button>
          <Button type="primary" @click="handleToastInfo">
            显示信息提示
          </Button>
        </view>
      </view>
      
      <!-- ErrorState 演示 -->
      <view class="demo-section">
        <view class="section-title">错误状态 (ErrorState)</view>
        <Button type="primary" @click="toggleError" block>
          {{ showError ? '隐藏错误状态' : '显示错误状态' }}
        </Button>
        
        <ErrorState 
          v-if="showError"
          icon="📡"
          title="加载失败"
          message="网络连接失败，请检查网络后重试"
          @retry="handleRetry"
        />
      </view>
      
      <!-- 组合示例 -->
      <view class="demo-section">
        <view class="section-title">组合示例</view>
        <InfoCard title="任务详情">
          <view class="task-info">
            <text class="task-name">清理积水点</text>
            <StatusBadge type="success" text="已完成" />
          </view>
          <view class="task-desc">
            <text>完成时间：2024-01-15 14:30</text>
          </view>
          <view class="task-actions">
            <Button type="secondary" @click="handleToastInfo">
              查看详情
            </Button>
          </view>
        </InfoCard>
      </view>
    </view>
  </view>
</template>

<script>
import { Button, InfoCard, FeatureCard, PageHeader, StatusBadge, ErrorState } from '@/components/UI';

import { showToast } from '@/components/UI';

export default {
  components: {
    Button,
    InfoCard,
    FeatureCard,
    PageHeader,
    StatusBadge,
    ErrorState
  },
  data() {
    return {
      showError: false
    };
  },
  methods: {
    handleToastSuccess() {
      showToast.success('操作成功！');
    },
    handleToastError() {
      showToast.error('操作失败，请重试');
    },
    handleToastInfo() {
      showToast.info('这是一条提示信息');
    },
    toggleError() {
      this.showError = !this.showError;
    },
    handleRetry() {
      showToast.info('正在重试...');
      setTimeout(() => {
        this.showError = false;
        showToast.success('重试成功！');
      }, 1000);
    }
  }
};
</script>

<style lang="scss" scoped>
@import '@/styles/_variables.scss';

.demo-page {
  min-height: 100vh;
  background: $background-color;
}

.demo-content {
  padding: $spacing-md;
}

.demo-section {
  margin-bottom: $spacing-xl;
  
  .section-title {
    font-size: $font-size-h3;
    font-weight: $font-weight-bold;
    color: $text-primary;
    margin-bottom: $spacing-md;
  }
}

.button-group {
  display: flex;
  flex-direction: column;
  gap: $spacing-md;
}

.feature-grid {
  display: grid;
  grid-template-columns: repeat(2, 1fr);
  gap: $spacing-md;
}

.demo-icon {
  font-size: 80rpx;
  line-height: 120rpx;
}

.badge-group {
  display: flex;
  flex-wrap: wrap;
  gap: $spacing-sm;
}

.card-text {
  font-size: $font-size-body;
  color: $text-secondary;
  line-height: $line-height-normal;
}

.task-info {
  display: flex;
  align-items: center;
  justify-content: space-between;
  margin-bottom: $spacing-sm;
  
  .task-name {
    font-size: $font-size-body;
    font-weight: $font-weight-medium;
    color: $text-primary;
  }
}

.task-desc {
  margin-bottom: $spacing-md;
  
  text {
    font-size: $font-size-small;
    color: $text-secondary;
  }
}

.task-actions {
  display: flex;
  justify-content: flex-end;
}
</style>
