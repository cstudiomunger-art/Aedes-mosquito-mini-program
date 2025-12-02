# OptimizedImage 优化图片组件

## 功能特性

- ✅ 自动图片压缩
- ✅ 懒加载支持
- ✅ 加载状态显示
- ✅ 错误状态处理
- ✅ 占位图支持
- ✅ 性能优化

## 使用方法

### 基础用法

```vue
<template>
  <OptimizedImage
    src="/path/to/image.jpg"
    width="200"
    height="200"
  />
</template>

<script>
import OptimizedImage from '@/components/OptimizedImage/OptimizedImage.vue';

export default {
  components: {
    OptimizedImage
  }
};
</script>
```

### 启用自动压缩

```vue
<OptimizedImage
  :src="imagePath"
  :auto-compress="true"
  :quality="75"
  width="100%"
  height="400rpx"
/>
```

### 自定义占位图

```vue
<OptimizedImage
  :src="imagePath"
  placeholder="/static/placeholder.png"
  mode="aspectFill"
/>
```

### 圆角图片

```vue
<OptimizedImage
  :src="imagePath"
  width="200rpx"
  height="200rpx"
  border-radius="16rpx"
/>
```

## Props

| 参数 | 类型 | 默认值 | 说明 |
|------|------|--------|------|
| src | String | - | 图片源（必填） |
| placeholder | String | '' | 占位图 |
| mode | String | 'aspectFill' | 图片模式 |
| width | String/Number | '100%' | 宽度 |
| height | String/Number | 'auto' | 高度 |
| lazyLoad | Boolean | true | 是否懒加载 |
| autoCompress | Boolean | false | 是否自动压缩 |
| quality | Number | 75 | 压缩质量(0-100) |
| showLoading | Boolean | true | 是否显示加载状态 |
| showError | Boolean | true | 是否显示错误状态 |
| borderRadius | String/Number | 0 | 圆角大小 |

## Events

| 事件名 | 说明 | 回调参数 |
|--------|------|----------|
| load | 图片加载成功 | - |
| error | 图片加载失败 | error |

## 性能优化说明

1. **自动压缩**: 启用 `autoCompress` 后，组件会自动检测图片大小，对超过限制的图片进行压缩
2. **懒加载**: 默认启用懒加载，只在图片进入视口时才开始加载
3. **渐进式加载**: 先显示占位图，图片加载完成后平滑过渡
4. **错误处理**: 加载失败时显示友好的错误提示

## 最佳实践

1. 对于用户上传的图片，建议启用 `autoCompress`
2. 列表中的缩略图使用较小的尺寸和较低的质量
3. 为重要图片提供合适的占位图
4. 根据实际需求调整压缩质量（75为推荐值）
