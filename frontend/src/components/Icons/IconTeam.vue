<template>
  <svg :width="size" :height="size" viewBox="0 0 100 100" fill="none" xmlns="http://www.w3.org/2000/svg">
    <!-- 团队图标 - 多人 -->
    <!-- 中间人物 -->
    <circle cx="50" cy="35" r="10" :fill="color" opacity="0.9"/>
    <path d="M50 48 C40 48 35 53 35 60 L35 70 L65 70 L65 60 C65 53 60 48 50 48 Z" :fill="color" opacity="0.9"/>
    
    <!-- 左侧人物 -->
    <circle cx="28" cy="40" r="8" :fill="color" opacity="0.6"/>
    <path d="M28 50 C20 50 16 54 16 60 L16 70 L40 70 L40 65" :fill="color" opacity="0.6"/>
    
    <!-- 右侧人物 -->
    <circle cx="72" cy="40" r="8" :fill="color" opacity="0.6"/>
    <path d="M72 50 C80 50 84 54 84 60 L84 70 L60 70 L60 65" :fill="color" opacity="0.6"/>
    
    <!-- 连接线 -->
    <path d="M28 45 Q40 50 50 45 Q60 50 72 45" :stroke="color" stroke-width="2" opacity="0.4" fill="none"/>
  </svg>
</template>

<script>
export default {
  name: 'IconTeam',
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
