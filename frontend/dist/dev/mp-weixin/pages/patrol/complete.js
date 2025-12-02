"use strict";
const common_vendor = require("../../common/vendor.js");
const api_patrol = require("../../api/patrol.js");
const store_user = require("../../store/user.js");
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
const _sfc_main = {
  components: {
    PageHeader: components_PageHeader_index.Component
  },
  data() {
    return {
      pointId: null,
      cleanedPhotoUrl: "",
      toolReturnPhotoUrl: "",
      isSubmitting: false
    };
  },
  computed: {
    canSubmit() {
      return this.cleanedPhotoUrl && this.toolReturnPhotoUrl && !this.isSubmitting;
    },
    userStore() {
      return store_user.useUserStore();
    }
  },
  onLoad(options) {
    if (options.pointId) {
      this.pointId = parseInt(options.pointId);
    } else {
      common_vendor.index.showToast({
        title: "参数错误",
        icon: "none"
      });
      setTimeout(() => {
        common_vendor.index.navigateBack();
      }, 1500);
    }
    if (!this.userStore.isLoggedIn) {
      common_vendor.index.showModal({
        title: "提示",
        content: "请先登录",
        showCancel: false,
        success: () => {
          common_vendor.index.navigateBack();
        }
      });
    }
  },
  methods: {
    // 选择清理后照片
    chooseCleanedPhoto() {
      common_vendor.index.chooseImage({
        count: 1,
        sizeType: ["compressed"],
        sourceType: ["camera", "album"],
        success: (res) => {
          this.cleanedPhotoUrl = res.tempFilePaths[0];
        },
        fail: () => {
          common_vendor.index.showToast({
            title: "选择照片失败",
            icon: "none"
          });
        }
      });
    },
    // 移除清理后照片
    removeCleanedPhoto() {
      this.cleanedPhotoUrl = "";
    },
    // 选择工具归还照片
    chooseToolReturnPhoto() {
      common_vendor.index.chooseImage({
        count: 1,
        sizeType: ["compressed"],
        sourceType: ["camera", "album"],
        success: (res) => {
          this.toolReturnPhotoUrl = res.tempFilePaths[0];
        },
        fail: () => {
          common_vendor.index.showToast({
            title: "选择照片失败",
            icon: "none"
          });
        }
      });
    },
    // 移除工具归还照片
    removeToolReturnPhoto() {
      this.toolReturnPhotoUrl = "";
    },
    // 提交完成清理
    async handleSubmit() {
      if (!this.canSubmit) {
        return;
      }
      this.isSubmitting = true;
      common_vendor.index.showLoading({
        title: "提交中...",
        mask: true
      });
      try {
        const result = await api_patrol.completeCleaning(
          this.pointId,
          this.cleanedPhotoUrl,
          this.toolReturnPhotoUrl
        );
        common_vendor.index.hideLoading();
        common_vendor.index.showToast({
          title: "清理完成！获得50积分",
          icon: "success",
          duration: 2e3
        });
        this.userStore.addPoints(50);
        setTimeout(() => {
          common_vendor.index.navigateBack();
        }, 2e3);
      } catch (error) {
        common_vendor.index.hideLoading();
        console.error("完成清理失败:", error);
        common_vendor.index.showToast({
          title: error.message || "提交失败",
          icon: "none"
        });
      } finally {
        this.isSubmitting = false;
      }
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
  return common_vendor.e({
    a: common_vendor.p({
      title: "完成清理",
      subtitle: "请上传清理后照片和工具归还照片",
      illustration: "✅"
    }),
    b: $data.cleanedPhotoUrl
  }, $data.cleanedPhotoUrl ? {
    c: $data.cleanedPhotoUrl,
    d: common_vendor.o((...args) => $options.removeCleanedPhoto && $options.removeCleanedPhoto(...args))
  } : {
    e: common_vendor.o((...args) => $options.chooseCleanedPhoto && $options.chooseCleanedPhoto(...args))
  }, {
    f: $data.toolReturnPhotoUrl
  }, $data.toolReturnPhotoUrl ? {
    g: $data.toolReturnPhotoUrl,
    h: common_vendor.o((...args) => $options.removeToolReturnPhoto && $options.removeToolReturnPhoto(...args))
  } : {
    i: common_vendor.o((...args) => $options.chooseToolReturnPhoto && $options.chooseToolReturnPhoto(...args))
  }, {
    j: common_vendor.t($data.isSubmitting ? "提交中..." : "完成清理"),
    k: !$options.canSubmit,
    l: common_vendor.o((...args) => $options.handleSubmit && $options.handleSubmit(...args))
  });
}
const MiniProgramPage = /* @__PURE__ */ common_vendor._export_sfc(_sfc_main, [["render", _sfc_render], ["__scopeId", "data-v-5d75df54"]]);
wx.createPage(MiniProgramPage);
