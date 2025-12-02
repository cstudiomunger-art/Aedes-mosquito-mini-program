# Loading Component

统一的加载组件，使用绿色主题的加载动画。

## 功能特性

- 🎨 符合绿色自然主题的加载动画
- 📏 支持三种尺寸：small、medium、large
- 🖼️ 支持全屏显示模式
- 🎭 可选遮罩层
- 🌿 创意的叶子脉动动画效果
- 💬 可自定义加载文字

## 使用方法

### 基础用法

```vue
<template>
  <Loading v-if="loading" />
</template>

<script>
import { Loading } from '@/components/UI'

export default {
  components: {
    Loading
  },
  data() {
    return {
      loading: true
    }
  }
}
</script>
```

### 自定义文字

```vue
<Loading text="加载数据中..." />
```

### 不同尺寸

```vue
<!-- 小尺寸 -->
<Loading size="small" text="加载中..." />

<!-- 中等尺寸（默认） -->
<Loading size="medium" text="加载中..." />

<!-- 大尺寸 -->
<Loading size="large" text="加载中..." />
```

### 全屏加载

```vue
<Loading fullscreen text="正在处理..." />
```

### 带遮罩层

```vue
<Loading fullscreen overlay text="请稍候..." />
```

## Props

| 属性 | 类型 | 默认值 | 说明 |
|------|------|--------|------|
| text | String | '加载中...' | 加载提示文字 |
| size | String | 'medium' | 尺寸，可选值：small / medium / large |
| fullscreen | Boolean | false | 是否全屏显示 |
| overlay | Boolean | false | 是否显示遮罩层（仅在fullscreen时有效） |

## 设计说明

### 动画效果

1. **旋转圆环**：主要的加载指示器，使用绿色渐变
2. **叶子脉动**：8个小圆点围绕中心脉动，增强自然主题感
3. **流畅过渡**：所有动画使用CSS3硬件加速，确保流畅性

### 颜色方案

- 圆环背景：`$background-green` (#E8F5E9)
- 圆环前景：`$primary-green` (#7CB342)
- 叶子颜色：`$primary-green` (#7CB342)
- 文字颜色：`$text-secondary` (#757575)

### 尺寸规格

- **Small**: 60rpx × 60rpx
- **Medium**: 80rpx × 80rpx
- **Large**: 120rpx × 120rpx

## 使用场景

1. **页面加载**：在页面数据加载时显示
2. **列表加载**：在列表数据加载时显示
3. **操作处理**：在提交表单或执行操作时显示
4. **全屏加载**：在需要阻止用户操作时使用全屏模式

## 示例

### 列表加载

```vue
<template>
  <view class="page">
    <Loading v-if="loading" text="加载列表..." />
    <view v-else class="list">
      <!-- 列表内容 -->
    </view>
  </view>
</template>
```

### 提交表单

```vue
<template>
  <view class="form">
    <button @click="handleSubmit">提交</button>
    <Loading v-if="submitting" fullscreen overlay text="提交中..." />
  </view>
</template>

<script>
export default {
  data() {
    return {
      submitting: false
    }
  },
  methods: {
    async handleSubmit() {
      this.submitting = true
      try {
        await this.submitForm()
      } finally {
        this.submitting = false
      }
    }
  }
}
</script>
```

## 性能优化

- 使用CSS3 transform和opacity属性，启用硬件加速
- 动画帧率保持在60fps
- 避免使用会触发重排的属性
- 使用v-if控制显示，不显示时不渲染DOM

## 可访问性

- 提供清晰的加载提示文字
- 使用语义化的class命名
- 支持自定义文字，便于国际化
