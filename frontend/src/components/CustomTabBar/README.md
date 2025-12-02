# CustomTabBar 自定义底部导航栏

## 概述

自定义底部导航栏组件，符合绿色主题设计规范，提供流畅的动画效果和更好的视觉体验。

## 特性

- ✅ 绿色主题配色（#7CB342）
- ✅ 选中状态动画效果（图标弹跳、文字缩放）
- ✅ 顶部渐变指示器
- ✅ 安全区域适配（支持刘海屏和底部横条）
- ✅ 点击反馈效果
- ✅ 平滑过渡动画

## 使用方法

### 方式一：使用原生 tabBar（推荐）

在 `pages.json` 中配置原生 tabBar 即可，已经使用了新的绿色主题图标：

```json
{
  "tabBar": {
    "color": "#757575",
    "selectedColor": "#7CB342",
    "borderStyle": "white",
    "backgroundColor": "#ffffff",
    "list": [...]
  }
}
```

### 方式二：使用自定义 tabBar（高级功能）

如果需要更多自定义功能和动画效果，可以使用自定义 tabBar 组件。

#### 1. 在 pages.json 中禁用原生 tabBar

```json
{
  "tabBar": {
    "custom": true,
    "list": [...]
  }
}
```

#### 2. 在每个 tabBar 页面中引入组件

```vue
<template>
  <view class="page">
    <!-- 页面内容 -->
    <view class="content">
      ...
    </view>
    
    <!-- 自定义 tabBar -->
    <CustomTabBar :current="0" />
  </view>
</template>

<script>
import CustomTabBar from '@/components/CustomTabBar';

export default {
  components: {
    CustomTabBar
  }
};
</script>

<style>
.page {
  padding-bottom: 120rpx; /* 为 tabBar 预留空间 */
}
</style>
```

#### 3. 设置当前页面索引

- 指挥中心：`:current="0"`
- 展示台：`:current="1"`
- 我的成就：`:current="2"`

## 设计规范

### 颜色

- 未选中文字：`#757575`（灰色）
- 选中文字：`#7CB342`（主绿色）
- 顶部指示器：绿色渐变（`#7CB342` → `#9CCC65`）
- 背景：`#FFFFFF`（白色）
- 分割线：`#E0E0E0`（浅灰）

### 尺寸

- 导航栏高度：`120rpx`
- 图标尺寸：`48rpx × 48rpx`
- 文字大小：`20rpx`
- 图标文字间距：`8rpx`
- 顶部指示器：`60rpx × 6rpx`

### 动画

- 图标选中：弹跳动画（scale 1 → 1.2 → 1.15）
- 文字选中：缩放动画（scale 1.05）
- 指示器：滑入动画（从上方滑入）
- 点击反馈：缩放效果（scale 0.95）
- 动画时长：`0.3s`
- 缓动函数：`cubic-bezier(0.68, -0.55, 0.265, 1.55)`

## 注意事项

1. **安全区域适配**：组件会自动处理底部安全区域（如 iPhone X 的横条）
2. **性能优化**：使用 CSS3 硬件加速（transform）确保动画流畅
3. **兼容性**：支持微信小程序、H5、App 端
4. **原生 vs 自定义**：
   - 原生 tabBar：性能更好，配置简单，推荐日常使用
   - 自定义 tabBar：功能更丰富，动画更炫酷，适合需要特殊效果的场景

## 更新日志

### v1.0.0 (2024-11-22)

- ✅ 初始版本
- ✅ 实现绿色主题设计
- ✅ 添加选中状态动画
- ✅ 支持安全区域适配
- ✅ 优化图标和文字间距
