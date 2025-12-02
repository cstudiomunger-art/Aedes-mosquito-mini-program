<template>
  <svg :width="size" :height="size" viewBox="0 0 100 100" fill="none" xmlns="http://www.w3.org/2000/svg">
    <!-- 知识图标 - 书本 -->
    <path d="M25 20 L25 80 L75 80 L75 20 Z" :fill="color" opacity="0.2"/>
    <path d="M25 20 L25 80 L75 80 L75 20 Z" :stroke="color" stroke-width="3"/>
    <line x1="50" y1="20" x2="50" y2="80" :stroke="color" stroke-width="2" opacity="0.5"/>
    <!-- 书签 -->
    <path d="M60 20 L60 45 L65 40 L70 45 L70 20" :fill="color" opacity="0.8"/>
    <!-- 文字线条 -->
    <line x1="32" y1="35" x2="45" y2="35" :stroke="color" stroke-width="2" opacity="0.6"/>
    <line x1="32" y1="45" x2="45" y2="45" :stroke="color" stroke-width="2" opacity="0.6"/>
    <line x1="32" y1="55" x2="45" y2="55" :stroke="color" stroke-width="2" opacity="0.6"/>
    <line x1="55" y1="55" x2="68" y2="55" :stroke="color" stroke-width="2" opacity="0.6"/>
    <line x1="55" y1="65" x2="68" y2="65" :stroke="color" stroke-width="2" opacity="0.6"/>
  </svg>
</template>

<script>
export default {
  name: 'IconKnowledge',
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
