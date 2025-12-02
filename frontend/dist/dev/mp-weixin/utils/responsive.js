"use strict";
const common_vendor = require("../common/vendor.js");
let systemInfo = null;
function getSystemInfo() {
  if (!systemInfo) {
    try {
      systemInfo = common_vendor.index.getSystemInfoSync();
    } catch (e) {
      console.error("获取系统信息失败:", e);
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
function getStatusBarHeight() {
  const info = getSystemInfo();
  return info.statusBarHeight || 20;
}
function getSafeAreaInsets() {
  const info = getSystemInfo();
  return info.safeAreaInsets || {
    top: info.statusBarHeight || 20,
    bottom: 0,
    left: 0,
    right: 0
  };
}
function getBottomSafeArea() {
  const insets = getSafeAreaInsets();
  return insets.bottom || 0;
}
exports.getBottomSafeArea = getBottomSafeArea;
exports.getSafeAreaInsets = getSafeAreaInsets;
exports.getStatusBarHeight = getStatusBarHeight;
exports.getSystemInfo = getSystemInfo;
