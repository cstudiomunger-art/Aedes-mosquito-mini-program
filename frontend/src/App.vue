<template>
  <view id="app">
    <!-- 应用根组件 -->
  </view>
</template>

<script>
import { initSafeArea } from '@/utils/safeArea';

export default {
  onLaunch: function() {
    // 初始化安全区域CSS变量
    const safeAreaInfo = initSafeArea();
  },
  onShow: function() {
    // 页面显示时更新安全区域（处理横竖屏切换）
    initSafeArea();
  },
  onHide: function() {
  }
}
</script>

<style lang="scss">
/* 引入全局样式 */
/* uni.scss is automatically injected by uni-app, no need to import explicitly */
</style>
