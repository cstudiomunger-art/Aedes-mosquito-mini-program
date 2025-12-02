# Skeleton 骨架屏组件

骨架屏组件用于在数据加载时显示占位内容，提升用户体验。

## 功能特性

- 支持自定义骨架屏数量
- 支持显示/隐藏图片骨架
- 支持显示/隐藏描述骨架
- 支持显示/隐藏底部信息骨架
- 流畅的加载动画效果
- 符合绿色主题设计

## 使用方法

### 基础用法

```vue
<template>
  <view>
    <!-- 数据加载时显示骨架屏 -->
    <Skeleton v-if="loading" :count="3" />
    
    <!-- 数据加载完成后显示实际内容 -->
    <view v-else class="content-list">
      <!-- 实际内容 -->
    </view>
  </view>
</template>

<script>
import { Skeleton } from '@/components/UI'

export default {
  components: {
    Skeleton
  },
  data() {
    return {
      loading: true
    }
  }
}
</script>
```

### 自定义配置

```vue
<!-- 显示5个骨架屏项 -->
<Skeleton :count="5" />

<!-- 不显示图片骨架 -->
<Skeleton :show-image="false" />

<!-- 不显示描述骨架 -->
<Skeleton :show-description="false" />

<!-- 不显示底部信息骨架 -->
<Skeleton :show-footer="false" />

<!-- 组合配置 -->
<Skeleton 
  :count="4" 
  :show-image="true" 
  :show-description="true" 
  :show-footer="false" 
/>
```

## Props

| 参数 | 说明 | 类型 | 默认值 |
|------|------|------|--------|
| count | 骨架屏数量 | Number | 3 |
| showImage | 是否显示图片骨架 | Boolean | true |
| showDescription | 是否显示描述骨架 | Boolean | true |
| showFooter | 是否显示底部信息骨架 | Boolean | true |

## 使用场景

### 列表页面

适用于巡逻页面、家庭防线页面等列表页面的加载状态：

```vue
<template>
  <view class="page">
    <PageHeader title="社区巡逻队" />
    
    <!-- 加载时显示骨架屏 -->
    <Skeleton v-if="loading" :count="5" />
    
    <!-- 空状态 -->
    <EmptyState v-else-if="list.length === 0" />
    
    <!-- 实际列表 -->
    <view v-else class="list">
      <view v-for="item in list" :key="item.id" class="list-item">
        <!-- 列表项内容 -->
      </view>
    </view>
  </view>
</template>
```

### 卡片列表

适用于任务卡片等内容的加载：

```vue
<Skeleton 
  v-if="loading" 
  :count="3" 
  :show-image="false" 
  :show-footer="true" 
/>
```

## 设计说明

- 骨架屏使用浅灰色背景（$background-color）
- 加载动画使用白色渐变从左到右滑动
- 动画持续时间为1.5秒，无限循环
- 骨架屏项之间有适当的间距
- 圆角和阴影与实际卡片保持一致

## 注意事项

1. 骨架屏应该在数据开始加载时立即显示
2. 骨架屏的结构应该尽量接近实际内容的布局
3. 不要让骨架屏显示时间过长（建议不超过3秒）
4. 如果加载失败，应该显示错误状态而不是骨架屏
