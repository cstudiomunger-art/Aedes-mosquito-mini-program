<template>
  <svg :width="size" :height="size" viewBox="0 0 100 100" fill="none" xmlns="http://www.w3.org/2000/svg">
    <!-- 上报图标 - 定位标记 -->
    <path d="M50 20 C35 20 25 30 25 45 C25 65 50 85 50 85 C50 85 75 65 75 45 C75 30 65 20 50 20 Z" :fill="color" opacity="0.9"/>
    <circle cx="50" cy="45" r="12" fill="white"/>
    <circle cx="50" cy="45" r="6" :fill="color"/>
    <!-- 警告标记 -->
    <circle cx="70" cy="25" r="10" fill="#EF5350"/>
    <text x="70" y="30" text-anchor="middle" fill="white" font-size="14" font-weight="bold">!</text>
  </svg>
</template>

<script>
export default {
  name: 'IconReport',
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
