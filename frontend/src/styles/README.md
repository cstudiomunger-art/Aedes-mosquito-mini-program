# 主题系统文档 Theme System Documentation

## 概述 Overview

本主题系统为小程序提供统一的视觉设计规范，包括色彩、字体、间距、圆角和阴影等设计元素。

This theme system provides unified visual design specifications for the mini-program, including colors, typography, spacing, border radius, and shadows.

## 文件结构 File Structure

```
styles/
├── _variables.scss   # 全局变量定义
├── _mixins.scss      # 可复用的样式混合
├── index.scss        # 入口文件
└── README.md         # 文档
```

## 使用方法 Usage

### 在组件中引入 Import in Components

```scss
// 方式1: 引入完整主题系统
@import '@/styles/index.scss';

// 方式2: 只引入变量
@import '@/styles/variables';

// 方式3: 引入变量和混合
@import '@/styles/variables';
@import '@/styles/mixins';
```

### 使用变量 Using Variables

```scss
.my-component {
  background: $primary-green;
  color: $text-primary;
  padding: $spacing-md;
  border-radius: $radius-lg;
  box-shadow: $shadow-card;
}
```

### 使用混合 Using Mixins

```scss
.my-button {
  @include btn-primary;
}

.my-card {
  @include card;
}

.centered-content {
  @include flex-center;
}

.truncated-text {
  @include text-ellipsis(2); // 2行省略
}
```

## 主要变量 Main Variables

### 色彩系统 Color System

#### 主色调 Primary Colors
- `$primary-green`: #7CB342 - 主要绿色
- `$primary-green-light`: #9CCC65 - 浅绿色
- `$primary-green-dark`: #558B2F - 深绿色

#### 功能色 Functional Colors
- `$success-color`: #4CAF50 - 成功
- `$warning-color`: #FFA726 - 警告
- `$error-color`: #EF5350 - 错误
- `$info-color`: #42A5F5 - 信息

#### 文字颜色 Text Colors
- `$text-primary`: #212121 - 主要文字
- `$text-secondary`: #757575 - 次要文字
- `$text-disabled`: #BDBDBD - 禁用文字

#### 背景色 Background Colors
- `$background-color`: #F5F5F5 - 页面背景
- `$card-background`: #FFFFFF - 卡片背景
- `$background-green`: #E8F5E9 - 浅绿背景

### 字体系统 Typography

#### 字体大小 Font Sizes
- `$font-size-h1`: 48rpx - 页面主标题
- `$font-size-h2`: 40rpx - 区块标题
- `$font-size-h3`: 36rpx - 卡片标题
- `$font-size-body`: 28rpx - 正文
- `$font-size-small`: 24rpx - 辅助文字
- `$font-size-mini`: 20rpx - 提示文字

#### 字重 Font Weights
- `$font-weight-regular`: 400
- `$font-weight-medium`: 500
- `$font-weight-bold`: 700

### 间距系统 Spacing System

- `$spacing-xs`: 8rpx
- `$spacing-sm`: 16rpx
- `$spacing-md`: 24rpx
- `$spacing-lg`: 32rpx
- `$spacing-xl`: 48rpx
- `$spacing-xxl`: 64rpx

### 圆角系统 Border Radius

- `$radius-sm`: 8rpx
- `$radius-md`: 12rpx
- `$radius-lg`: 16rpx
- `$radius-xl`: 24rpx
- `$radius-round`: 50%

### 阴影系统 Shadow System

- `$shadow-sm`: 小阴影
- `$shadow-md`: 中等阴影
- `$shadow-lg`: 大阴影
- `$shadow-xl`: 超大阴影
- `$shadow-card`: 卡片阴影
- `$shadow-green`: 绿色主题阴影

## 常用混合 Common Mixins

### 布局 Layout
- `@include flex-center($direction)` - Flexbox居中
- `@include flex-between` - 两端对齐
- `@include flex-start` - 起始对齐

### 按钮 Buttons
- `@include btn-primary` - 主要按钮
- `@include btn-secondary` - 次要按钮
- `@include btn-base($bg-color, $text-color)` - 自定义按钮

### 卡片 Cards
- `@include card($radius, $shadow)` - 基础卡片
- `@include gradient-card` - 渐变卡片

### 文字 Typography
- `@include text-ellipsis($lines)` - 文字省略
- `@include heading($size)` - 标题样式

### 动画 Animations
- `@include fade-in($duration, $delay)` - 淡入动画
- `@include slide-up-fade-in($duration, $delay)` - 上滑淡入
- `@include scale-animation` - 缩放动画
- `@include spin-animation` - 旋转动画

### 页面头部 Header
- `@include page-header` - 绿色渐变头部

### 工具 Utilities
- `@include safe-area($position)` - 安全区域适配
- `@include hide-scrollbar` - 隐藏滚动条
- `@include absolute-center` - 绝对居中
- `@include image-fit($fit)` - 图片适配

## 示例 Examples

### 创建主要按钮 Create Primary Button

```scss
.submit-button {
  @include btn-primary;
  width: 100%;
}
```

### 创建信息卡片 Create Info Card

```scss
.info-card {
  @include card;
  margin-bottom: $spacing-md;
  
  .card-title {
    @include heading(h3);
    margin-bottom: $spacing-sm;
  }
  
  .card-content {
    font-size: $font-size-body;
    color: $text-secondary;
    @include text-ellipsis(3);
  }
}
```

### 创建页面头部 Create Page Header

```scss
.page-header {
  @include page-header;
  
  .header-title {
    font-size: $font-size-h1;
    font-weight: $font-weight-bold;
    margin-bottom: $spacing-xs;
  }
}
```

### 创建图标网格 Create Icon Grid

```scss
.icon-grid {
  display: grid;
  grid-template-columns: repeat(4, 1fr);
  gap: $spacing-md;
  padding: $spacing-md;
  
  .icon-item {
    @include flex-center(column);
    gap: $spacing-xs;
    
    .icon-wrapper {
      width: 120rpx;
      height: 120rpx;
      border-radius: $radius-lg;
      background: $gradient-card;
      @include flex-center;
      box-shadow: $shadow-sm;
      @include scale-animation;
    }
  }
}
```

## 注意事项 Notes

1. **单位使用**: 使用 `rpx` 单位以适配不同屏幕尺寸
2. **向后兼容**: 原有的 `$uni-*` 变量已映射到新主题系统，保持向后兼容
3. **性能优化**: 避免过度使用动画，控制阴影层级
4. **安全区域**: 在需要的地方使用 `@include safe-area()` 适配刘海屏
5. **可访问性**: 确保颜色对比度符合标准，可点击区域不小于 88rpx

## 更新日志 Changelog

### v1.0.0 (2024)
- 初始版本
- 建立完整的主题系统
- 定义色彩、字体、间距、圆角和阴影系统
- 创建可复用的混合样式片段
