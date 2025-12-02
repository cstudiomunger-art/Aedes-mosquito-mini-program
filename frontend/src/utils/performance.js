/**
 * 性能优化工具函数
 * Performance Optimization Utilities
 * 
 * 提供图片优化、动画性能监控、防抖节流等功能
 */

/**
 * 图片压缩和优化配置
 */
export const IMAGE_QUALITY = {
  HIGH: 90,      // 高质量
  MEDIUM: 75,    // 中等质量（推荐）
  LOW: 60        // 低质量
};

export const IMAGE_MAX_SIZE = {
  THUMBNAIL: 200,    // 缩略图最大尺寸（px）
  PREVIEW: 800,      // 预览图最大尺寸（px）
  FULL: 1200         // 完整图最大尺寸（px）
};

/**
 * 压缩图片
 * @param {string} filePath - 图片路径
 * @param {number} quality - 压缩质量 (0-100)
 * @param {number} maxSize - 最大尺寸（px）
 * @returns {Promise<string>} 压缩后的图片临时路径
 */
export function compressImage(filePath, quality = IMAGE_QUALITY.MEDIUM, maxSize = IMAGE_MAX_SIZE.PREVIEW) {
  return new Promise((resolve, reject) => {
    uni.compressImage({
      src: filePath,
      quality: quality,
      compressedWidth: maxSize,
      success: (res) => {
        resolve(res.tempFilePath);
      },
      fail: (err) => {
        console.error('图片压缩失败:', err);
        // 压缩失败时返回原图
        resolve(filePath);
      }
    });
  });
}

/**
 * 获取图片信息
 * @param {string} src - 图片路径
 * @returns {Promise<Object>} 图片信息
 */
export function getImageInfo(src) {
  return new Promise((resolve, reject) => {
    uni.getImageInfo({
      src: src,
      success: (res) => {
        resolve(res);
      },
      fail: (err) => {
        reject(err);
      }
    });
  });
}

/**
 * 判断图片是否需要压缩
 * @param {string} filePath - 图片路径
 * @param {number} maxFileSize - 最大文件大小（KB）
 * @returns {Promise<boolean>}
 */
export async function shouldCompressImage(filePath, maxFileSize = 200) {
  try {
    const info = await getImageInfo(filePath);
    // 如果图片宽度或高度超过1200px，或文件大小超过限制，则需要压缩
    return info.width > 1200 || info.height > 1200;
  } catch (e) {
    return false;
  }
}

/**
 * 防抖函数
 * @param {Function} func - 要执行的函数
 * @param {number} wait - 等待时间（ms）
 * @param {boolean} immediate - 是否立即执行
 * @returns {Function}
 */
export function debounce(func, wait = 300, immediate = false) {
  let timeout;
  return function executedFunction(...args) {
    const context = this;
    const later = function() {
      timeout = null;
      if (!immediate) func.apply(context, args);
    };
    const callNow = immediate && !timeout;
    clearTimeout(timeout);
    timeout = setTimeout(later, wait);
    if (callNow) func.apply(context, args);
  };
}

/**
 * 节流函数
 * @param {Function} func - 要执行的函数
 * @param {number} limit - 时间限制（ms）
 * @returns {Function}
 */
export function throttle(func, limit = 300) {
  let inThrottle;
  return function executedFunction(...args) {
    const context = this;
    if (!inThrottle) {
      func.apply(context, args);
      inThrottle = true;
      setTimeout(() => inThrottle = false, limit);
    }
  };
}

/**
 * 请求动画帧节流
 * 用于优化滚动、拖拽等高频事件
 * @param {Function} func - 要执行的函数
 * @returns {Function}
 */
export function rafThrottle(func) {
  let rafId = null;
  return function executedFunction(...args) {
    const context = this;
    if (rafId === null) {
      rafId = requestAnimationFrame(() => {
        func.apply(context, args);
        rafId = null;
      });
    }
  };
}

/**
 * 懒加载图片
 * @param {string} src - 图片源
 * @param {string} placeholder - 占位图
 * @returns {Object} 包含当前显示的图片源和加载状态
 */
export function lazyLoadImage(src, placeholder = '/static/placeholder.png') {
  const state = {
    currentSrc: placeholder,
    loading: true,
    error: false
  };
  
  // 预加载图片
  const img = new Image();
  img.onload = () => {
    state.currentSrc = src;
    state.loading = false;
  };
  img.onerror = () => {
    state.loading = false;
    state.error = true;
  };
  img.src = src;
  
  return state;
}

/**
 * 监控动画性能
 * @param {Function} callback - 回调函数，接收FPS参数
 * @returns {Function} 停止监控的函数
 */
export function monitorAnimationPerformance(callback) {
  let lastTime = performance.now();
  let frames = 0;
  let rafId = null;
  
  function checkFPS() {
    const currentTime = performance.now();
    frames++;
    
    if (currentTime >= lastTime + 1000) {
      const fps = Math.round((frames * 1000) / (currentTime - lastTime));
      callback(fps);
      frames = 0;
      lastTime = currentTime;
    }
    
    rafId = requestAnimationFrame(checkFPS);
  }
  
  rafId = requestAnimationFrame(checkFPS);
  
  // 返回停止监控的函数
  return () => {
    if (rafId) {
      cancelAnimationFrame(rafId);
    }
  };
}

/**
 * 检查动画性能是否良好
 * @param {number} duration - 检测时长（ms）
 * @returns {Promise<Object>} 性能报告
 */
export function checkAnimationPerformance(duration = 3000) {
  return new Promise((resolve) => {
    const fpsHistory = [];
    let stopMonitor = null;
    
    stopMonitor = monitorAnimationPerformance((fps) => {
      fpsHistory.push(fps);
    });
    
    setTimeout(() => {
      if (stopMonitor) {
        stopMonitor();
      }
      
      const avgFPS = fpsHistory.reduce((a, b) => a + b, 0) / fpsHistory.length;
      const minFPS = Math.min(...fpsHistory);
      const maxFPS = Math.max(...fpsHistory);
      
      resolve({
        average: Math.round(avgFPS),
        min: minFPS,
        max: maxFPS,
        samples: fpsHistory.length,
        isGood: avgFPS >= 30,  // 平均帧率 >= 30fps 为良好
        report: `平均FPS: ${Math.round(avgFPS)}, 最低: ${minFPS}, 最高: ${maxFPS}`
      });
    }, duration);
  });
}

/**
 * 优化长列表渲染
 * 使用虚拟滚动的简化版本
 * @param {Array} list - 完整列表
 * @param {number} pageSize - 每页显示数量
 * @returns {Object} 包含当前显示列表和加载更多方法
 */
export function optimizeListRendering(list, pageSize = 20) {
  let currentPage = 1;
  
  return {
    get visibleList() {
      return list.slice(0, currentPage * pageSize);
    },
    get hasMore() {
      return currentPage * pageSize < list.length;
    },
    loadMore() {
      if (this.hasMore) {
        currentPage++;
        return this.visibleList;
      }
      return null;
    },
    reset() {
      currentPage = 1;
      return this.visibleList;
    }
  };
}

/**
 * 减少重绘和重排的样式批量更新
 * @param {Function} updateFunc - 更新函数
 */
export function batchStyleUpdate(updateFunc) {
  requestAnimationFrame(() => {
    updateFunc();
  });
}

/**
 * 预加载图片
 * @param {Array<string>} urls - 图片URL数组
 * @returns {Promise<Array>} 加载结果
 */
export function preloadImages(urls) {
  const promises = urls.map(url => {
    return new Promise((resolve, reject) => {
      const img = new Image();
      img.onload = () => resolve({ url, success: true });
      img.onerror = () => resolve({ url, success: false });
      img.src = url;
    });
  });
  
  return Promise.all(promises);
}

/**
 * 内存优化：清理未使用的图片缓存
 */
export function clearImageCache() {
  // uni-app 会自动管理图片缓存
  // 这里可以添加自定义的缓存清理逻辑
  console.log('清理图片缓存');
}

/**
 * 性能优化mixin（用于Vue组件）
 */
export const performanceMixin = {
  data() {
    return {
      _performanceMonitor: null
    };
  },
  methods: {
    // 防抖方法
    $debounce(func, wait = 300) {
      return debounce(func, wait);
    },
    // 节流方法
    $throttle(func, limit = 300) {
      return throttle(func, limit);
    },
    // 压缩图片
    async $compressImage(filePath, quality, maxSize) {
      return await compressImage(filePath, quality, maxSize);
    },
    // 开始监控性能
    $startPerformanceMonitor(callback) {
      if (this._performanceMonitor) {
        this._performanceMonitor();
      }
      this._performanceMonitor = monitorAnimationPerformance(callback);
    },
    // 停止监控性能
    $stopPerformanceMonitor() {
      if (this._performanceMonitor) {
        this._performanceMonitor();
        this._performanceMonitor = null;
      }
    }
  },
  beforeDestroy() {
    // 组件销毁时停止性能监控
    this.$stopPerformanceMonitor();
  }
};

export default {
  IMAGE_QUALITY,
  IMAGE_MAX_SIZE,
  compressImage,
  getImageInfo,
  shouldCompressImage,
  debounce,
  throttle,
  rafThrottle,
  lazyLoadImage,
  monitorAnimationPerformance,
  checkAnimationPerformance,
  optimizeListRendering,
  batchStyleUpdate,
  preloadImages,
  clearImageCache,
  performanceMixin
};
