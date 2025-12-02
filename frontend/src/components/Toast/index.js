/**
 * Toast组件导出
 * Toast Component Export
 */

import Toast from './Toast.vue';

export default Toast;

/**
 * Toast工具函数
 * 用于在任何地方显示Toast提示
 * 
 * 使用方法：
 * import { showToast } from '@/components/Toast';
 * 
 * showToast.success('操作成功');
 * showToast.error('操作失败');
 * showToast.info('提示信息');
 */

let toastInstance = null;

// 创建Toast实例
function createToastInstance() {
  if (toastInstance) {
    return toastInstance;
  }
  
  // 使用uni-app的方式显示Toast
  // 这是一个简化版本，实际使用时可以通过Vue实例挂载
  return {
    show(options) {
      const { type = 'info', message = '', duration = 2000 } = options;
      
      // 使用uni-app原生Toast，但应用自定义样式
      uni.showToast({
        title: message,
        icon: type === 'success' ? 'success' : 'none',
        duration: duration,
        mask: false
      });
    }
  };
}

export const showToast = {
  success(message, duration = 2000) {
    const instance = createToastInstance();
    instance.show({ type: 'success', message, duration });
  },
  
  error(message, duration = 2000) {
    const instance = createToastInstance();
    instance.show({ type: 'error', message, duration });
  },
  
  info(message, duration = 2000) {
    const instance = createToastInstance();
    instance.show({ type: 'info', message, duration });
  }
};
