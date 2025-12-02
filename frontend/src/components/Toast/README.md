# Toast 组件

Toast组件用于显示简短的提示信息，支持成功、错误和信息三种类型。

## 特性

- ✅ 三种类型：成功、错误、信息
- ✅ 绿色主题色彩
- ✅ 自动消失
- ✅ 流畅的淡入动画
- ✅ 响应式设计

## 使用方法

### 方法1：使用工具函数（推荐）

```javascript
import { showToast } from '@/components/Toast';

// 成功提示
showToast.success('操作成功');

// 错误提示
showToast.error('操作失败，请重试');

// 信息提示
showToast.info('这是一条提示信息');

// 自定义持续时间（毫秒）
showToast.success('保存成功', 3000);
```

### 方法2：使用组件

```vue
<template>
  <view>
    <Toast 
      ref="toast"
      type="success"
      message="操作成功"
      :duration="2000"
    />
    
    <button @click="showToast">显示提示</button>
  </view>
</template>

<script>
import Toast from '@/components/Toast';

export default {
  components: {
    Toast
  },
  methods: {
    showToast() {
      this.$refs.toast.show();
    }
  }
};
</script>
```

## Props

| 属性 | 类型 | 默认值 | 说明 |
|------|------|--------|------|
| type | String | 'info' | Toast类型：'success' \| 'error' \| 'info' |
| message | String | '' | 显示的消息内容 |
| duration | Number | 2000 | 显示持续时间（毫秒），0表示不自动关闭 |

## 方法

| 方法名 | 说明 | 参数 |
|--------|------|------|
| show | 显示Toast | - |
| hide | 隐藏Toast | - |

## 样式说明

### 成功样式
- 背景色：绿色 (#4CAF50)
- 图标：✓
- 文字颜色：白色

### 错误样式
- 背景色：红色 (#EF5350)
- 图标：✕
- 文字颜色：白色

### 信息样式
- 背景色：蓝色 (#42A5F5)
- 图标：ℹ
- 文字颜色：白色

## 注意事项

1. Toast会显示在屏幕中央
2. 默认2秒后自动消失
3. 同时只能显示一个Toast
4. Toast不会阻止用户操作（pointer-events: none）
5. 支持多行文本自动换行

## 示例

```javascript
// 在页面中使用
export default {
  methods: {
    async handleSubmit() {
      try {
        await this.submitData();
        showToast.success('提交成功');
      } catch (error) {
        showToast.error('提交失败：' + error.message);
      }
    },
    
    handleInfo() {
      showToast.info('请先完成必填项');
    }
  }
};
```

## 设计规范

Toast组件遵循以下设计规范：
- 使用主题色彩系统
- 圆角：16rpx
- 内边距：24rpx 32rpx
- 阴影：$shadow-lg
- 动画时长：0.3s
- 最小宽度：300rpx
- 最大宽度：500rpx
