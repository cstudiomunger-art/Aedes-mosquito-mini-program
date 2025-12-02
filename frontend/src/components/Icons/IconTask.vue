<template>
  <svg :width="size" :height="size" viewBox="0 0 100 100" fill="none" xmlns="http://www.w3.org/2000/svg">
    <!-- 任务列表图标 -->
    <rect x="20" y="15" width="60" height="70" :fill="color" opacity="0.2" rx="4"/>
    <rect x="20" y="15" width="60" height="70" :stroke="color" stroke-width="3" rx="4"/>
    <!-- 复选框 -->
    <rect x="28" y="28" width="12" height="12" :stroke="color" stroke-width="2" rx="2"/>
    <path d="M30 34 L34 38 L38 30" :stroke="color" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"/>
    <line x1="45" y1="34" x2="70" y2="34" :stroke="color" stroke-width="2" stroke-linecap="round"/>
    
    <rect x="28" y="48" width="12" height="12" :stroke="color" stroke-width="2" rx="2"/>
    <path d="M30 54 L34 58 L38 50" :stroke="color" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"/>
    <line x1="45" y1="54" x2="70" y2="54" :stroke="color" stroke-width="2" stroke-linecap="round"/>
    
    <rect x="28" y="68" width="12" height="12" :stroke="color" stroke-width="2" rx="2"/>
    <line x1="45" y1="74" x2="70" y2="74" :stroke="color" stroke-width="2" stroke-linecap="round"/>
  </svg>
</template>

<script>
export default {
  name: 'IconTask',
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
