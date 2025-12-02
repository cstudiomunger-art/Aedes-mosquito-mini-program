<template>
  <svg :width="size" :height="size" viewBox="0 0 100 100" fill="none" xmlns="http://www.w3.org/2000/svg">
    <!-- 设置图标 - 齿轮 -->
    <circle cx="50" cy="50" r="15" :fill="color" opacity="0.9"/>
    <circle cx="50" cy="50" r="8" fill="white"/>
    
    <!-- 齿轮齿 -->
    <rect x="47" y="20" width="6" height="12" :fill="color" rx="2"/>
    <rect x="47" y="68" width="6" height="12" :fill="color" rx="2"/>
    <rect x="20" y="47" width="12" height="6" :fill="color" rx="2"/>
    <rect x="68" y="47" width="12" height="6" :fill="color" rx="2"/>
    
    <rect x="30" y="30" width="6" height="12" :fill="color" rx="2" transform="rotate(-45 33 36)"/>
    <rect x="64" y="64" width="6" height="12" :fill="color" rx="2" transform="rotate(-45 67 70)"/>
    <rect x="64" y="30" width="6" height="12" :fill="color" rx="2" transform="rotate(45 67 36)"/>
    <rect x="30" y="64" width="6" height="12" :fill="color" rx="2" transform="rotate(45 33 70)"/>
  </svg>
</template>

<script>
export default {
  name: 'IconSettings',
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
