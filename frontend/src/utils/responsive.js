/**
 * 响应式工具函数
 * Responsive Utility Functions
 * 
 * 提供屏幕尺寸检测、适配计算等功能
 */

/**
 * 屏幕尺寸分类
 */
export const SCREEN_SIZES = {
  SMALL: 'small',      // < 375px (iPhone SE等小屏设备)
  MEDIUM: 'medium',    // 375px - 414px (标准手机)
  LARGE: 'large',      // 414px - 768px (大屏手机)
  TABLET: 'tablet'     // >= 768px (平板)
};

/**
 * 获取系统信息（缓存）
 */
let systemInfo = null;

export function getSystemInfo() {
  if (!systemInfo) {
    try {
      systemInfo = uni.getSystemInfoSync();
    } catch (e) {
      console.error('获取系统信息失败:', e);
      // 返回默认值
      systemInfo = {
        windowWidth: 375,
        windowHeight: 667,
        screenWidth: 375,
        screenHeight: 667,
        pixelRatio: 2,
        statusBarHeight: 20,
        safeArea: {
          top: 20,
          bottom: 0,
          left: 0,
          right: 375
        },
        safeAreaInsets: {
          top: 20,
          bottom: 0,
          left: 0,
          right: 0
        }
      };
    }
  }
  return systemInfo;
}

/**
 * 获取屏幕尺寸分类
 */
export function getScreenSize() {
  const info = getSystemInfo();
  const width = info.windowWidth;
  
  if (width < 375) {
    return SCREEN_SIZES.SMALL;
  } else if (width < 414) {
    return SCREEN_SIZES.MEDIUM;
  } else if (width < 768) {
    return SCREEN_SIZES.LARGE;
  } else {
    return SCREEN_SIZES.TABLET;
  }
}

/**
 * 判断是否为小屏设备
 */
export function isSmallScreen() {
  return getScreenSize() === SCREEN_SIZES.SMALL;
}

/**
 * 判断是否为平板设备
 */
export function isTablet() {
  return getScreenSize() === SCREEN_SIZES.TABLET;
}

/**
 * 获取状态栏高度（px）
 */
export function getStatusBarHeight() {
  const info = getSystemInfo();
  return info.statusBarHeight || 20;
}

/**
 * 获取安全区域信息
 */
export function getSafeAreaInsets() {
  const info = getSystemInfo();
  return info.safeAreaInsets || {
    top: info.statusBarHeight || 20,
    bottom: 0,
    left: 0,
    right: 0
  };
}

/**
 * 获取底部安全区域高度（px）
 */
export function getBottomSafeArea() {
  const insets = getSafeAreaInsets();
  return insets.bottom || 0;
}

/**
 * 根据屏幕尺寸调整字体大小
 * @param {number} baseSize - 基础字体大小（rpx）
 * @returns {number} 调整后的字体大小（rpx）
 */
export function adjustFontSize(baseSize) {
  const screenSize = getScreenSize();
  
  switch (screenSize) {
    case SCREEN_SIZES.SMALL:
      return Math.max(baseSize * 0.9, 20); // 小屏缩小10%，最小20rpx
    case SCREEN_SIZES.TABLET:
      return baseSize * 1.1; // 平板放大10%
    default:
      return baseSize;
  }
}

/**
 * 根据屏幕尺寸调整间距
 * @param {number} baseSpacing - 基础间距（rpx）
 * @returns {number} 调整后的间距（rpx）
 */
export function adjustSpacing(baseSpacing) {
  const screenSize = getScreenSize();
  
  switch (screenSize) {
    case SCREEN_SIZES.SMALL:
      return Math.max(baseSpacing * 0.85, 8); // 小屏缩小15%，最小8rpx
    case SCREEN_SIZES.TABLET:
      return baseSpacing * 1.2; // 平板放大20%
    default:
      return baseSpacing;
  }
}

/**
 * 根据屏幕尺寸调整图标大小
 * @param {number} baseSize - 基础图标大小（rpx）
 * @returns {number} 调整后的图标大小（rpx）
 */
export function adjustIconSize(baseSize) {
  const screenSize = getScreenSize();
  
  switch (screenSize) {
    case SCREEN_SIZES.SMALL:
      return Math.max(baseSize * 0.9, 32); // 小屏缩小10%，最小32rpx
    case SCREEN_SIZES.TABLET:
      return baseSize * 1.15; // 平板放大15%
    default:
      return baseSize;
  }
}

/**
 * 获取网格列数（根据屏幕尺寸）
 * @param {number} defaultColumns - 默认列数
 * @returns {number} 调整后的列数
 */
export function getGridColumns(defaultColumns = 4) {
  const screenSize = getScreenSize();
  
  switch (screenSize) {
    case SCREEN_SIZES.SMALL:
      return Math.max(defaultColumns - 1, 3); // 小屏减少1列，最少3列
    case SCREEN_SIZES.TABLET:
      return defaultColumns + 2; // 平板增加2列
    default:
      return defaultColumns;
  }
}

/**
 * rpx转px
 * @param {number} rpx - rpx值
 * @returns {number} px值
 */
export function rpxToPx(rpx) {
  const info = getSystemInfo();
  const screenWidth = info.screenWidth;
  return (rpx / 750) * screenWidth;
}

/**
 * px转rpx
 * @param {number} px - px值
 * @returns {number} rpx值
 */
export function pxToRpx(px) {
  const info = getSystemInfo();
  const screenWidth = info.screenWidth;
  return (px / screenWidth) * 750;
}

/**
 * 获取响应式样式对象
 * @returns {Object} 包含各种响应式尺寸的样式对象
 */
export function getResponsiveStyles() {
  const screenSize = getScreenSize();
  const isSmall = screenSize === SCREEN_SIZES.SMALL;
  const isTabletDevice = screenSize === SCREEN_SIZES.TABLET;
  
  return {
    // 字体大小
    fontSize: {
      h1: adjustFontSize(48),
      h2: adjustFontSize(40),
      h3: adjustFontSize(36),
      body: adjustFontSize(28),
      small: adjustFontSize(24),
      mini: adjustFontSize(20)
    },
    // 间距
    spacing: {
      xs: adjustSpacing(8),
      sm: adjustSpacing(16),
      md: adjustSpacing(24),
      lg: adjustSpacing(32),
      xl: adjustSpacing(48),
      xxl: adjustSpacing(64)
    },
    // 图标大小
    iconSize: {
      small: adjustIconSize(32),
      medium: adjustIconSize(48),
      large: adjustIconSize(64),
      xlarge: adjustIconSize(80)
    },
    // 网格列数
    gridColumns: {
      default: getGridColumns(4),
      features: getGridColumns(2)
    },
    // 屏幕信息
    screen: {
      size: screenSize,
      isSmall,
      isTablet: isTabletDevice
    }
  };
}

/**
 * 创建响应式mixin（用于Vue组件）
 */
export const responsiveMixin = {
  data() {
    return {
      screenSize: getScreenSize(),
      isSmallScreen: isSmallScreen(),
      isTablet: isTablet(),
      responsiveStyles: getResponsiveStyles()
    };
  },
  onShow() {
    // 页面显示时更新响应式信息（处理横竖屏切换）
    this.updateResponsiveInfo();
  },
  methods: {
    updateResponsiveInfo() {
      // 清除缓存，重新获取系统信息
      systemInfo = null;
      this.screenSize = getScreenSize();
      this.isSmallScreen = isSmallScreen();
      this.isTablet = isTablet();
      this.responsiveStyles = getResponsiveStyles();
    }
  }
};

export default {
  SCREEN_SIZES,
  getSystemInfo,
  getScreenSize,
  isSmallScreen,
  isTablet,
  getStatusBarHeight,
  getSafeAreaInsets,
  getBottomSafeArea,
  adjustFontSize,
  adjustSpacing,
  adjustIconSize,
  getGridColumns,
  rpxToPx,
  pxToRpx,
  getResponsiveStyles,
  responsiveMixin
};
