<template>
  <svg :width="size" :height="size" viewBox="0 0 100 100" fill="none" xmlns="http://www.w3.org/2000/svg">
    <!-- 数据统计图标 - 柱状图 -->
    <rect x="15" y="60" width="15" height="25" :fill="color" opacity="0.7" rx="2"/>
    <rect x="35" y="45" width="15" height="40" :fill="color" opacity="0.8" rx="2"/>
    <rect x="55" y="30" width="15" height="55" :fill="color" opacity="0.9" rx="2"/>
    <rect x="75" y="50" width="15" height="35" :fill="color" opacity="0.75" rx="2"/>
    <!-- 上升箭头 -->
    <path d="M85 20 L85 35 L75 25 Z" fill="#4CAF50"/>
    <path d="M75 25 L85 15" :stroke="color" stroke-width="3" stroke-linecap="round"/>
  </svg>
</template>

<script>
export default {
  name: 'IconStats',
  props: {
    size: {
      type: String,
      default: '48'
    },
    color: {
      type: String,
      default: '#7CB342'
    }
  }
};
</script>
