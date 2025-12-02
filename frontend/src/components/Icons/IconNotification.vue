<template>
  <svg :width="size" :height="size" viewBox="0 0 100 100" fill="none" xmlns="http://www.w3.org/2000/svg">
    <!-- 通知铃铛图标 -->
    <path d="M50 20 C50 20 45 20 45 25 L45 30 C35 32 28 40 28 50 L28 65 L22 72 L78 72 L72 65 L72 50 C72 40 65 32 55 30 L55 25 C55 20 50 20 50 20 Z" :fill="color" opacity="0.9"/>
    <path d="M42 72 C42 78 45 82 50 82 C55 82 58 78 58 72" :stroke="color" stroke-width="3" stroke-linecap="round"/>
    <!-- 通知点 -->
    <circle cx="65" cy="30" r="8" fill="#EF5350"/>
    <text x="65" y="34" text-anchor="middle" fill="white" font-size="10" font-weight="bold">3</text>
  </svg>
</template>

<script>
export default {
  name: 'IconNotification',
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
