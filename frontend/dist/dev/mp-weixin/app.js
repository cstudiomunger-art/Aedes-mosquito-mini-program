"use strict";
Object.defineProperty(exports, Symbol.toStringTag, { value: "Module" });
const common_vendor = require("./common/vendor.js");
const utils_safeArea = require("./utils/safeArea.js");
if (!Math) {
  "./pages/index/index.js";
  "./pages/household/index.js";
  "./pages/patrol/index.js";
  "./pages/patrol/report.js";
  "./pages/patrol/my-reports.js";
  "./pages/patrol/detail.js";
  "./pages/patrol/complete.js";
  "./pages/article/detail.js";
  "./pages/shop/index.js";
  "./pages/volunteer/index.js";
  "./pages/volunteer/detail.js";
  "./pages/volunteer/my-activities.js";
  "./pages/event/index.js";
  "./pages/event/detail.js";
  "./pages/event/my-registrations.js";
  "./pages/encyclopedia/index.js";
  "./pages/plan/index.js";
  "./pages/profile/index.js";
  "./pages/visual-test/index.js";
  "./pages/interaction-test/index.js";
  "./pages/accessibility-test/index.js";
  "./pages/profile/achievements.js";
  "./pages/profile/stats.js";
  "./pages/settings/index.js";
  "./pages/help/index.js";
  "./pages/about/index.js";
  "./pages/login/index.js";
}
const _sfc_main = {
  onLaunch: function() {
    utils_safeArea.initSafeArea();
  },
  onShow: function() {
    utils_safeArea.initSafeArea();
  },
  onHide: function() {
  }
};
function _sfc_render(_ctx, _cache, $props, $setup, $data, $options) {
  return {};
}
const App = /* @__PURE__ */ common_vendor._export_sfc(_sfc_main, [["render", _sfc_render]]);
function createApp() {
  const app = common_vendor.createSSRApp(App);
  const pinia = common_vendor.createPinia();
  app.use(pinia);
  return {
    app
  };
}
createApp().app.mount("#app");
exports.createApp = createApp;
