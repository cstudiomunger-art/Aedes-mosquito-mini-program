<template>
  <svg :width="size" :height="size" viewBox="0 0 100 100" fill="none" xmlns="http://www.w3.org/2000/svg">
    <!-- 家庭图标 -->
    <path d="M50 15 L85 45 L85 85 L15 85 L15 45 Z" :fill="color" opacity="0.2"/>
    <path d="M50 15 L85 45 L85 85 L15 85 L15 45 Z" :stroke="color" stroke-width="4" stroke-linejoin="round"/>
    <rect x="40" y="60" width="20" height="25" :fill="color" opacity="0.8"/>
    <rect x="25" y="50" width="15" height="15" :fill="color" opacity="0.6"/>
    <rect x="60" y="50" width="15" height="15" :fill="color" opacity="0.6"/>
    <!-- 心形装饰 -->
    <path d="M50 35 C45 30 35 35 35 42 C35 48 50 55 50 55 C50 55 65 48 65 42 C65 35 55 30 50 35 Z" fill="#EF5350" opacity="0.8"/>
  </svg>
</template>

<script>
export default {
  name: 'IconHome',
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
