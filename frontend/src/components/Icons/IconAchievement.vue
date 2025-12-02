<template>
  <svg :width="size" :height="size" viewBox="0 0 100 100" fill="none" xmlns="http://www.w3.org/2000/svg">
    <!-- 成就图标 - 奖杯 -->
    <path d="M35 25 L35 35 C35 45 40 50 50 50 C60 50 65 45 65 35 L65 25 Z" :fill="color" opacity="0.9"/>
    <rect x="30" y="20" width="40" height="8" :fill="color" rx="2"/>
    <path d="M45 50 L45 65 L55 65 L55 50" :fill="color" opacity="0.8"/>
    <rect x="38" y="65" width="24" height="8" :fill="color" rx="2"/>
    <!-- 手柄 -->
    <path d="M30 25 C20 25 15 30 15 35 C15 40 20 42 25 42 L30 35" :fill="color" opacity="0.6"/>
    <path d="M70 25 C80 25 85 30 85 35 C85 40 80 42 75 42 L70 35" :fill="color" opacity="0.6"/>
    <!-- 星星装饰 -->
    <path d="M50 30 L52 36 L58 36 L53 40 L55 46 L50 42 L45 46 L47 40 L42 36 L48 36 Z" fill="#FFA726"/>
  </svg>
</template>

<script>
export default {
  name: 'IconAchievement',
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
