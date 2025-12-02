# UI组件库文档

本文档介绍了小程序前端UI组件库的使用方法。所有组件都遵循绿色自然主题设计系统。

## 组件列表

### 1. Button (按钮组件)

按钮组件提供主要按钮和次要按钮两种样式。

#### Props

| 属性 | 类型 | 默认值 | 说明 |
|------|------|--------|------|
| type | String | 'primary' | 按钮类型：'primary' \| 'secondary' |
| disabled | Boolean | false | 是否禁用 |
| block | Boolean | false | 是否为块级按钮（占满宽度） |

#### Events

| 事件名 | 说明 | 回调参数 |
|--------|------|----------|
| click | 点击按钮时触发 | event |

#### 使用示例

```vue
<template>
  <view>
    <!-- 主要按钮 -->
    <Button type="primary" @click="handleClick">
      确认
    </Button>
    
    <!-- 次要按钮 -->
    <Button type="secondary" @click="handleCancel">
      取消
    </Button>
    
    <!-- 块级按钮 -->
    <Button type="primary" block>
      提交
    </Button>
    
    <!-- 禁用按钮 -->
    <Button type="primary" disabled>
      已禁用
    </Button>
  </view>
</template>

<script>
import { Button } from '@/components/UI';

export default {
  components: {
    Button
  },
  methods: {
    handleClick() {
      console.log('按钮被点击');
    }
  }
};
</script>
```

---

### 2. InfoCard (信息卡片组件)

信息卡片用于展示带标题、图标和内容的信息块。

#### Props

| 属性 | 类型 | 默认值 | 说明 |
|------|------|--------|------|
| title | String | '' | 卡片标题 |
| icon | String | '' | 图标路径 |

#### Slots

| 插槽名 | 说明 |
|--------|------|
| header | 自定义头部内容 |
| default | 卡片主体内容 |

#### Events

| 事件名 | 说明 | 回调参数 |
|--------|------|----------|
| click | 点击卡片时触发 | event |

#### 使用示例

```vue
<template>
  <view>
    <!-- 基础用法 -->
    <InfoCard 
      title="巡逻任务" 
      icon="/static/icons/patrol.png"
      @click="handleCardClick"
    >
      <text>今日已完成3个巡逻点</text>
    </InfoCard>
    
    <!-- 自定义头部 -->
    <InfoCard>
      <template #header>
        <view class="custom-header">
          <text>自定义头部</text>
        </view>
      </template>
      <text>卡片内容</text>
    </InfoCard>
  </view>
</template>

<script>
import { InfoCard } from '@/components/UI';

export default {
  components: {
    InfoCard
  }
};
</script>
```

---

### 3. FeatureCard (功能卡片组件)

功能卡片用于首页功能展示，采用渐变背景和居中布局。

#### Props

| 属性 | 类型 | 默认值 | 说明 |
|------|------|--------|------|
| title | String | '' | 功能标题 |
| description | String | '' | 功能描述 |
| icon | String | '' | 图标路径 |

#### Slots

| 插槽名 | 说明 |
|--------|------|
| icon | 自定义图标内容 |
| default | 卡片额外内容 |

#### Events

| 事件名 | 说明 | 回调参数 |
|--------|------|----------|
| click | 点击卡片时触发 | event |

#### 使用示例

```vue
<template>
  <view class="feature-grid">
    <FeatureCard
      title="巡逻打卡"
      description="记录巡逻轨迹"
      icon="/static/icons/patrol.png"
      @click="goToPatrol"
    />
    
    <FeatureCard
      title="家庭防线"
      description="管理家庭任务"
      icon="/static/icons/household.png"
      @click="goToHousehold"
    />
  </view>
</template>

<script>
import { FeatureCard } from '@/components/UI';

export default {
  components: {
    FeatureCard
  },
  methods: {
    goToPatrol() {
      uni.navigateTo({ url: '/pages/patrol/index' });
    }
  }
};
</script>

<style lang="scss" scoped>
.feature-grid {
  display: grid;
  grid-template-columns: repeat(2, 1fr);
  gap: 24rpx;
  padding: 24rpx;
}
</style>
```

---

### 4. PageHeader (页面头部组件)

页面头部组件提供绿色渐变背景和装饰性图案。

#### Props

| 属性 | 类型 | 默认值 | 说明 |
|------|------|--------|------|
| title | String | '' | 主标题 |
| subtitle | String | '' | 副标题 |
| customStyle | Object | {} | 自定义样式对象 |

#### Slots

| 插槽名 | 说明 |
|--------|------|
| default | 自定义头部内容 |

#### 使用示例

```vue
<template>
  <view>
    <!-- 基础用法 -->
    <PageHeader 
      title="伊蚊清剿队" 
      subtitle="守护健康，从我做起"
    />
    
    <!-- 自定义内容 -->
    <PageHeader title="我的">
      <view class="user-info">
        <image class="avatar" src="/static/avatar.png" />
        <text class="username">张三</text>
      </view>
    </PageHeader>
    
    <!-- 自定义样式 -->
    <PageHeader 
      title="首页"
      :customStyle="{ minHeight: '300rpx' }"
    />
  </view>
</template>

<script>
import { PageHeader } from '@/components/UI';

export default {
  components: {
    PageHeader
  }
};
</script>
```

---

### 5. StatusBadge (状态徽章组件)

状态徽章用于显示不同状态的标签。

#### Props

| 属性 | 类型 | 默认值 | 说明 |
|------|------|--------|------|
| type | String | 'info' | 状态类型：'success' \| 'warning' \| 'info' \| 'pending' |
| text | String | '' | 显示文本 |

#### Slots

| 插槽名 | 说明 |
|--------|------|
| default | 自定义徽章内容 |

#### 使用示例

```vue
<template>
  <view>
    <!-- 成功状态 -->
    <StatusBadge type="success" text="已完成" />
    
    <!-- 警告状态 -->
    <StatusBadge type="warning" text="待审核" />
    
    <!-- 信息状态 -->
    <StatusBadge type="info" text="进行中" />
    
    <!-- 待处理状态 -->
    <StatusBadge type="pending" text="待处理" />
    
    <!-- 自定义内容 -->
    <StatusBadge type="success">
      <text>✓ 已完成</text>
    </StatusBadge>
  </view>
</template>

<script>
import { StatusBadge } from '@/components/UI';

export default {
  components: {
    StatusBadge
  }
};
</script>
```

---

## 全局注册（可选）

如果需要在所有页面中使用这些组件，可以在 `main.js` 中全局注册：

```javascript
import Vue from 'vue';
import UIComponents from '@/components/UI';

// 全局注册所有UI组件
Object.keys(UIComponents).forEach(key => {
  Vue.component(key, UIComponents[key]);
});
```

## 主题定制

所有组件都基于 `@/styles/variables.scss` 中定义的主题变量。如需定制主题，请修改该文件中的变量值。

主要变量包括：
- 颜色：`$primary-green`, `$secondary-green` 等
- 字体：`$font-size-h1`, `$font-size-body` 等
- 间距：`$spacing-xs`, `$spacing-sm` 等
- 圆角：`$radius-sm`, `$radius-md` 等
- 阴影：`$shadow-sm`, `$shadow-md` 等

## 注意事项

1. 所有组件都使用 `rpx` 单位，自动适配不同屏幕尺寸
2. 组件支持 uni-app 的所有平台（微信小程序、H5、App）
3. 建议配合主题系统的 mixins 使用，保持样式一致性
4. 组件内部已处理点击反馈和动画效果

### 6. Toast (提示组件)

Toast组件用于显示简短的提示信息，支持成功、错误和信息三种类型。

#### 使用工具函数（推荐）

```javascript
import { showToast } from '@/components/UI';

// 成功提示
showToast.success('操作成功');

// 错误提示
showToast.error('操作失败，请重试');

// 信息提示
showToast.info('这是一条提示信息');

// 自定义持续时间（毫秒）
showToast.success('保存成功', 3000);
```

#### Props

| 属性 | 类型 | 默认值 | 说明 |
|------|------|--------|------|
| type | String | 'info' | Toast类型：'success' \| 'error' \| 'info' |
| message | String | '' | 显示的消息内容 |
| duration | Number | 2000 | 显示持续时间（毫秒） |

#### 方法

| 方法名 | 说明 | 参数 |
|--------|------|------|
| show | 显示Toast | - |
| hide | 隐藏Toast | - |

#### 使用示例

```vue
<template>
  <view>
    <Button @click="handleSuccess">显示成功提示</Button>
    <Button @click="handleError">显示错误提示</Button>
  </view>
</template>

<script>
import { Button, showToast } from '@/components/UI';

export default {
  components: {
    Button
  },
  methods: {
    async handleSuccess() {
      try {
        await this.submitData();
        showToast.success('提交成功');
      } catch (error) {
        showToast.error('提交失败：' + error.message);
      }
    },
    handleError() {
      showToast.info('请先完成必填项');
    }
  }
};
</script>
```

---

### 7. ErrorState (错误状态组件)

ErrorState组件用于显示错误页面或错误状态，提供友好的错误提示和重试功能。

#### Props

| 属性 | 类型 | 默认值 | 说明 |
|------|------|--------|------|
| title | String | '出错了' | 错误标题 |
| message | String | '抱歉，页面加载失败，请稍后重试' | 错误消息 |
| icon | String | '⚠️' | 错误图标 |
| showRetry | Boolean | true | 是否显示重试按钮 |
| retryText | String | '重试' | 重试按钮文字 |

#### Events

| 事件名 | 说明 | 回调参数 |
|--------|------|----------|
| retry | 点击重试按钮时触发 | - |

#### Slots

| 插槽名 | 说明 |
|--------|------|
| default | 自定义底部内容 |
| extra | 在错误消息和重试按钮之间插入额外内容 |

#### 使用示例

```vue
<template>
  <view class="page">
    <Loading v-if="loading" />
    
    <ErrorState 
      v-else-if="error"
      title="加载失败"
      message="网络连接失败，请检查网络后重试"
      @retry="loadData"
    />
    
    <view v-else class="content">
      <!-- 页面内容 -->
    </view>
  </view>
</template>

<script>
import { ErrorState, Loading } from '@/components/UI';

export default {
  components: {
    ErrorState,
    Loading
  },
  data() {
    return {
      loading: false,
      error: false,
      data: null
    };
  },
  methods: {
    async loadData() {
      this.loading = true;
      this.error = false;
      
      try {
        const res = await this.$api.getData();
        this.data = res.data;
      } catch (err) {
        this.error = true;
      } finally {
        this.loading = false;
      }
    }
  },
  onLoad() {
    this.loadData();
  }
};
</script>
```

#### 常见使用场景

```vue
<!-- 网络错误 -->
<ErrorState 
  icon="📡"
  title="网络连接失败"
  message="请检查您的网络连接后重试"
  @retry="loadData"
/>

<!-- 404错误 -->
<ErrorState 
  icon="🔍"
  title="页面不存在"
  message="您访问的页面不存在或已被删除"
  retry-text="返回首页"
  @retry="goHome"
/>

<!-- 权限错误 -->
<ErrorState 
  icon="🔒"
  title="权限不足"
  message="您没有权限访问此内容"
  :show-retry="false"
/>
```

---

### 8. EmptyState (空状态组件)

EmptyState组件用于显示空数据状态，提供友好的空状态提示。

#### Props

| 属性 | 类型 | 默认值 | 说明 |
|------|------|--------|------|
| title | String | '暂无数据' | 空状态标题 |
| description | String | '' | 空状态描述 |
| image | String | '' | 空状态图片路径 |

#### 使用示例

```vue
<template>
  <view>
    <EmptyState 
      v-if="list.length === 0"
      title="暂无巡逻记录"
      description="开始您的第一次巡逻吧"
      image="/static/illustrations/empty-patrol.png"
    />
    
    <view v-else class="list">
      <!-- 列表内容 -->
    </view>
  </view>
</template>

<script>
import { EmptyState } from '@/components/UI';

export default {
  components: {
    EmptyState
  },
  data() {
    return {
      list: []
    };
  }
};
</script>
```

---

### 9. Loading (加载组件)

Loading组件用于显示加载状态。

#### Props

| 属性 | 类型 | 默认值 | 说明 |
|------|------|--------|------|
| text | String | '加载中...' | 加载提示文字 |
| size | String | 'medium' | 加载器大小：'small' \| 'medium' \| 'large' |

#### 使用示例

```vue
<template>
  <view>
    <Loading v-if="loading" text="正在加载数据..." />
    
    <view v-else class="content">
      <!-- 内容 -->
    </view>
  </view>
</template>

<script>
import { Loading } from '@/components/UI';

export default {
  components: {
    Loading
  },
  data() {
    return {
      loading: true
    };
  }
};
</script>
```

---

### 10. Skeleton (骨架屏组件)

Skeleton组件用于在数据加载时显示占位内容。

#### Props

| 属性 | 类型 | 默认值 | 说明 |
|------|------|--------|------|
| rows | Number | 3 | 骨架屏行数 |
| avatar | Boolean | false | 是否显示头像占位 |
| loading | Boolean | true | 是否显示骨架屏 |

#### 使用示例

```vue
<template>
  <view>
    <Skeleton v-if="loading" :rows="5" avatar />
    
    <view v-else class="content">
      <!-- 实际内容 -->
    </view>
  </view>
</template>

<script>
import { Skeleton } from '@/components/UI';

export default {
  components: {
    Skeleton
  },
  data() {
    return {
      loading: true
    };
  }
};
</script>
```

---
