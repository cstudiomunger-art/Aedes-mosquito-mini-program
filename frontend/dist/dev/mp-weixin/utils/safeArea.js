"use strict";
const utils_responsive = require("./responsive.js");
function setupSafeAreaVars() {
  try {
    const systemInfo = utils_responsive.getSystemInfo();
    const safeAreaInsets = utils_responsive.getSafeAreaInsets();
    const statusBarHeight = utils_responsive.getStatusBarHeight();
    const bottomSafeArea = utils_responsive.getBottomSafeArea();
    if (typeof document !== "undefined") {
      const root = document.documentElement || document.body;
      if (root && root.style) {
        root.style.setProperty("--status-bar-height", `${statusBarHeight}px`);
        root.style.setProperty("--safe-area-top", `${safeAreaInsets.top}px`);
        root.style.setProperty("--safe-area-bottom", `${safeAreaInsets.bottom}px`);
        root.style.setProperty("--safe-area-left", `${safeAreaInsets.left}px`);
        root.style.setProperty("--safe-area-right", `${safeAreaInsets.right}px`);
        root.style.setProperty("--window-height", `${systemInfo.windowHeight}px`);
        root.style.setProperty("--window-width", `${systemInfo.windowWidth}px`);
      }
    }
    return {
      statusBarHeight,
      safeAreaInsets,
      bottomSafeArea,
      systemInfo
    };
  } catch (e) {
    console.error("设置安全区域CSS变量失败:", e);
    return null;
  }
}
function initSafeArea() {
  return setupSafeAreaVars();
}
exports.initSafeArea = initSafeArea;
