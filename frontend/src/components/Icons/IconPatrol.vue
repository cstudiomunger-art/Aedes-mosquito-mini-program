<template>
  <svg :width="size" :height="size" viewBox="0 0 100 100" fill="none" xmlns="http://www.w3.org/2000/svg">
    <!-- 巡逻图标 - 人物行走 -->
    <circle cx="50" cy="25" r="12" :fill="color" opacity="0.9"/>
    <path d="M50 40 L50 65" :stroke="color" stroke-width="6" stroke-linecap="round"/>
    <path d="M50 50 L35 60" :stroke="color" stroke-width="5" stroke-linecap="round"/>
    <path d="M50 50 L65 45" :stroke="color" stroke-width="5" stroke-linecap="round"/>
    <path d="M50 65 L40 85" :stroke="color" stroke-width="5" stroke-linecap="round"/>
    <path d="M50 65 L60 90" :stroke="color" stroke-width="5" stroke-linecap="round"/>
    <!-- 路径线 -->
    <path d="M20 90 Q35 85 50 90 T80 90" :stroke="color" stroke-width="2" stroke-dasharray="4 4" opacity="0.5"/>
  </svg>
</template>

<script>
export default {
  name: 'IconPatrol',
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
