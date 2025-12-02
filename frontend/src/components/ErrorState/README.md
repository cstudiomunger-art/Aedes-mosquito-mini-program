# ErrorState 组件

ErrorState组件用于显示错误页面或错误状态，提供友好的错误提示和重试功能。

## 特性

- ✅ 友好的错误提示界面
- ✅ 可自定义错误图标、标题和消息
- ✅ 内置重试按钮
- ✅ 支持自定义额外内容
- ✅ 流畅的弹跳动画
- ✅ 绿色主题按钮

## 使用方法

### 基础用法

```vue
<template>
  <view>
    <ErrorState 
      title="加载失败"
      message="网络连接失败，请检查网络后重试"
      @retry="handleRetry"
    />
  </view>
</template>

<script>
import ErrorState from '@/components/ErrorState';

export default {
  components: {
    ErrorState
  },
  methods: {
    handleRetry() {
      // 重新加载数据
      this.loadData();
    }
  }
};
</script>
```

### 自定义图标

```vue
<template>
  <ErrorState 
    icon="😢"
    title="找不到内容"
    message="您访问的内容不存在或已被删除"
    @retry="goBack"
  />
</template>
```

### 隐藏重试按钮

```vue
<template>
  <ErrorState 
    title="权限不足"
    message="您没有权限访问此页面"
    :show-retry="false"
  />
</template>
```

### 自定义重试按钮文字

```vue
<template>
  <ErrorState 
    title="操作失败"
    message="提交数据失败，请重试"
    retry-text="重新提交"
    @retry="handleSubmit"
  />
</template>
```

### 添加额外内容

```vue
<template>
  <ErrorState 
    title="加载失败"
    message="数据加载失败"
    @retry="handleRetry"
  >
    <template #extra>
      <view class="error-code">错误代码: 500</view>
    </template>
    
    <view class="help-link" @click="goToHelp">
      查看帮助文档
    </view>
  </ErrorState>
</template>
```

## Props

| 属性 | 类型 | 默认值 | 说明 |
|------|------|--------|------|
| title | String | '出错了' | 错误标题 |
| message | String | '抱歉，页面加载失败，请稍后重试' | 错误消息 |
| icon | String | '⚠️' | 错误图标（支持emoji或文字） |
| showRetry | Boolean | true | 是否显示重试按钮 |
| retryText | String | '重试' | 重试按钮文字 |

## Events

| 事件名 | 说明 | 回调参数 |
|--------|------|----------|
| retry | 点击重试按钮时触发 | - |

## Slots

| 插槽名 | 说明 |
|--------|------|
| default | 自定义底部内容 |
| extra | 在错误消息和重试按钮之间插入额外内容 |

## 常见使用场景

### 1. 网络错误

```vue
<ErrorState 
  icon="📡"
  title="网络连接失败"
  message="请检查您的网络连接后重试"
  @retry="loadData"
/>
```

### 2. 404错误

```vue
<ErrorState 
  icon="🔍"
  title="页面不存在"
  message="您访问的页面不存在或已被删除"
  retry-text="返回首页"
  @retry="goHome"
/>
```

### 3. 权限错误

```vue
<ErrorState 
  icon="🔒"
  title="权限不足"
  message="您没有权限访问此内容"
  :show-retry="false"
/>
```

### 4. 服务器错误

```vue
<ErrorState 
  icon="⚠️"
  title="服务器错误"
  message="服务器暂时无法响应，请稍后重试"
  @retry="loadData"
>
  <template #extra>
    <text class="error-code">错误代码: 500</text>
  </template>
</ErrorState>
```

### 5. 数据加载失败

```vue
<ErrorState 
  icon="📦"
  title="加载失败"
  message="数据加载失败，请重试"
  @retry="refreshData"
/>
```

## 在页面中使用

### 示例1：列表页面错误处理

```vue
<template>
  <view class="page">
    <Loading v-if="loading" />
    
    <ErrorState 
      v-else-if="error"
      :message="errorMessage"
      @retry="loadList"
    />
    
    <view v-else class="list">
      <!-- 列表内容 -->
    </view>
  </view>
</template>

<script>
import ErrorState from '@/components/ErrorState';
import Loading from '@/components/Loading';

export default {
  components: {
    ErrorState,
    Loading
  },
  data() {
    return {
      loading: false,
      error: false,
      errorMessage: '',
      list: []
    };
  },
  methods: {
    async loadList() {
      this.loading = true;
      this.error = false;
      
      try {
        const res = await this.$api.getList();
        this.list = res.data;
      } catch (err) {
        this.error = true;
        this.errorMessage = err.message || '加载失败，请重试';
      } finally {
        this.loading = false;
      }
    }
  },
  onLoad() {
    this.loadList();
  }
};
</script>
```

### 示例2：详情页面错误处理

```vue
<template>
  <view class="page">
    <ErrorState 
      v-if="notFound"
      icon="🔍"
      title="内容不存在"
      message="您访问的内容不存在或已被删除"
      retry-text="返回列表"
      @retry="goBack"
    />
    
    <ErrorState 
      v-else-if="loadError"
      @retry="loadDetail"
    />
    
    <view v-else class="detail">
      <!-- 详情内容 -->
    </view>
  </view>
</template>

<script>
import ErrorState from '@/components/ErrorState';

export default {
  components: {
    ErrorState
  },
  data() {
    return {
      notFound: false,
      loadError: false,
      detail: null
    };
  },
  methods: {
    async loadDetail() {
      try {
        const res = await this.$api.getDetail(this.id);
        this.detail = res.data;
        this.notFound = false;
        this.loadError = false;
      } catch (err) {
        if (err.code === 404) {
          this.notFound = true;
        } else {
          this.loadError = true;
        }
      }
    },
    goBack() {
      uni.navigateBack();
    }
  }
};
</script>
```

## 样式说明

- 最小高度：400rpx
- 内边距：64rpx 32rpx
- 图标大小：120rpx
- 标题字体：36rpx，加粗
- 消息字体：28rpx，次要文字色
- 重试按钮：使用主题绿色按钮样式
- 动画：弹跳效果，持续0.6秒

## 设计规范

ErrorState组件遵循以下设计规范：
- 居中对齐布局
- 友好的错误提示文案
- 清晰的视觉层次
- 明确的操作引导
- 流畅的动画效果
- 符合主题色彩系统

## 注意事项

1. 错误消息应该简洁明了，避免技术术语
2. 根据错误类型选择合适的图标
3. 提供明确的解决方案或操作指引
4. 重试按钮应该触发实际的重试逻辑
5. 对于不可恢复的错误，可以隐藏重试按钮
6. 可以通过slot添加额外的帮助信息或链接
