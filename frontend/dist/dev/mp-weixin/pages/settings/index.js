"use strict";
const common_vendor = require("../../common/vendor.js");
require("../../components/Button/index.js");
require("../../components/Card/index.js");
const components_PageHeader_index = require("../../components/PageHeader/index.js");
require("../../components/StatusBadge/index.js");
require("../../components/Banner/index.js");
require("../../components/EmptyState/index.js");
require("../../components/ErrorState/index.js");
require("../../components/Loading/index.js");
require("../../components/Skeleton/index.js");
require("../../components/Toast/index.js");
require("../../components/OptimizedImage/index.js");
const store_user = require("../../store/user.js");
const _sfc_main = {
  components: {
    PageHeader: components_PageHeader_index.Component
  },
  data() {
    return {
      notificationsEnabled: true,
      cacheSize: "2.5MB"
    };
  },
  methods: {
    toggleNotifications(e) {
      this.notificationsEnabled = e.detail.value;
      common_vendor.index.showToast({
        title: this.notificationsEnabled ? "已开启通知" : "已关闭通知",
        icon: "none"
      });
    },
    clearCache() {
      common_vendor.index.showModal({
        title: "清除缓存",
        content: "确定要清除应用缓存吗？",
        success: (res) => {
          if (res.confirm) {
            common_vendor.index.showLoading({ title: "清理中" });
            setTimeout(() => {
              this.cacheSize = "0KB";
              common_vendor.index.hideLoading();
              common_vendor.index.showToast({ title: "清理完成", icon: "success" });
            }, 1e3);
          }
        }
      });
    },
    navigateToProfile() {
      common_vendor.index.showToast({ title: "功能开发中", icon: "none" });
    },
    navigateToSecurity() {
      common_vendor.index.showToast({ title: "功能开发中", icon: "none" });
    },
    handleLogout() {
      common_vendor.index.showModal({
        title: "退出登录",
        content: "确定要退出当前账号吗？",
        success: (res) => {
          if (res.confirm) {
            const userStore = store_user.useUserStore();
            userStore.logout();
            common_vendor.index.reLaunch({ url: "/pages/index/index" });
          }
        }
      });
    }
  }
};
if (!Array) {
  const _easycom_PageHeader2 = common_vendor.resolveComponent("PageHeader");
  _easycom_PageHeader2();
}
const _easycom_PageHeader = () => "../../components/PageHeader/PageHeader.js";
if (!Math) {
  _easycom_PageHeader();
}
function _sfc_render(_ctx, _cache, $props, $setup, $data, $options) {
  return {
    a: common_vendor.p({
      title: "设置",
      subtitle: "应用偏好设置",
      illustration: "⚙️"
    }),
    b: $data.notificationsEnabled,
    c: common_vendor.o((...args) => $options.toggleNotifications && $options.toggleNotifications(...args)),
    d: common_vendor.t($data.cacheSize),
    e: common_vendor.o((...args) => $options.clearCache && $options.clearCache(...args)),
    f: common_vendor.o((...args) => $options.navigateToProfile && $options.navigateToProfile(...args)),
    g: common_vendor.o((...args) => $options.navigateToSecurity && $options.navigateToSecurity(...args)),
    h: common_vendor.o((...args) => $options.handleLogout && $options.handleLogout(...args))
  };
}
const MiniProgramPage = /* @__PURE__ */ common_vendor._export_sfc(_sfc_main, [["render", _sfc_render], ["__scopeId", "data-v-b4180827"]]);
wx.createPage(MiniProgramPage);
