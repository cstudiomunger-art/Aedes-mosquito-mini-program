/**
 * 安全区域工具函数
 * Safe Area Utility Functions
 * 
 * 处理不同设备的安全区域适配，包括刘海屏、底部横条等
 */

import { getSystemInfo, getSafeAreaInsets, getStatusBarHeight, getBottomSafeArea } from './responsive';

/**
 * 设置CSS变量到页面根元素
 * 用于在CSS中使用安全区域值
 */
export function setupSafeAreaVars() {
  try {
    const systemInfo = getSystemInfo();
    const safeAreaInsets = getSafeAreaInsets();
    const statusBarHeight = getStatusBarHeight();
    const bottomSafeArea = getBottomSafeArea();

    // 设置CSS变量 (仅在H5环境或支持document的环境下执行)
    if (typeof document !== 'undefined') {
      const root = document.documentElement || document.body;
      if (root && root.style) {
        root.style.setProperty('--status-bar-height', `${statusBarHeight}px`);
        root.style.setProperty('--safe-area-top', `${safeAreaInsets.top}px`);
        root.style.setProperty('--safe-area-bottom', `${safeAreaInsets.bottom}px`);
        root.style.setProperty('--safe-area-left', `${safeAreaInsets.left}px`);
        root.style.setProperty('--safe-area-right', `${safeAreaInsets.right}px`);
        root.style.setProperty('--window-height', `${systemInfo.windowHeight}px`);
        root.style.setProperty('--window-width', `${systemInfo.windowWidth}px`);
      }
    }

    return {
      statusBarHeight,
      safeAreaInsets,
      bottomSafeArea,
      systemInfo
    };
  } catch (e) {
    console.error('设置安全区域CSS变量失败:', e);
    return null;
  }
}

/**
 * 判断是否为刘海屏设备
 */
export function isNotchScreen() {
  const safeAreaInsets = getSafeAreaInsets();
  // 如果顶部安全区域大于20px，通常是刘海屏
  return safeAreaInsets.top > 20;
}

/**
 * 判断是否有底部安全区域（如iPhone X系列的横条）
 */
export function hasBottomSafeArea() {
  const bottomSafeArea = getBottomSafeArea();
  return bottomSafeArea > 0;
}

/**
 * 获取页面内容区域的实际高度（扣除状态栏和底部安全区域）
 */
export function getContentHeight() {
  const systemInfo = getSystemInfo();
  const safeAreaInsets = getSafeAreaInsets();

  return systemInfo.windowHeight - safeAreaInsets.top - safeAreaInsets.bottom;
}

/**
 * 获取适配后的顶部padding值
 * @param {number} extraPadding - 额外的padding值（px）
 */
export function getTopPadding(extraPadding = 0) {
  const statusBarHeight = getStatusBarHeight();
  return statusBarHeight + extraPadding;
}

/**
 * 获取适配后的底部padding值
 * @param {number} extraPadding - 额外的padding值（px）
 */
export function getBottomPadding(extraPadding = 0) {
  const bottomSafeArea = getBottomSafeArea();
  return bottomSafeArea + extraPadding;
}

/**
 * 创建安全区域mixin（用于Vue组件）
 */
export const safeAreaMixin = {
  data() {
    return {
      statusBarHeight: 20,
      safeAreaInsets: {
        top: 20,
        bottom: 0,
        left: 0,
        right: 0
      },
      isNotchScreen: false,
      hasBottomSafeArea: false
    };
  },
  onLoad() {
    this.updateSafeAreaInfo();
  },
  onShow() {
    this.updateSafeAreaInfo();
  },
  methods: {
    updateSafeAreaInfo() {
      this.statusBarHeight = getStatusBarHeight();
      this.safeAreaInsets = getSafeAreaInsets();
      this.isNotchScreen = isNotchScreen();
      this.hasBottomSafeArea = hasBottomSafeArea();

      // 设置全局CSS变量
      setupSafeAreaVars();
    }
  }
};

/**
 * 在App.vue中初始化安全区域
 * 应该在应用启动时调用一次
 */
export function initSafeArea() {
  return setupSafeAreaVars();
}

export default {
  setupSafeAreaVars,
  isNotchScreen,
  hasBottomSafeArea,
  getContentHeight,
  getTopPadding,
  getBottomPadding,
  safeAreaMixin,
  initSafeArea
};
