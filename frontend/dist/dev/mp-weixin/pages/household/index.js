"use strict";
const common_vendor = require("../../common/vendor.js");
const api_household = require("../../api/household.js");
const store_user = require("../../store/user.js");
require("../../components/Button/index.js");
require("../../components/Card/index.js");
const components_PageHeader_index = require("../../components/PageHeader/index.js");
require("../../components/StatusBadge/index.js");
require("../../components/Banner/index.js");
const components_EmptyState_index = require("../../components/EmptyState/index.js");
const components_ErrorState_index = require("../../components/ErrorState/index.js");
const components_Loading_index = require("../../components/Loading/index.js");
const components_Skeleton_index = require("../../components/Skeleton/index.js");
require("../../components/Toast/index.js");
require("../../components/OptimizedImage/index.js");
const SopTaskCard = () => "../../components/SopTaskCard/SopTaskCard.js";
const _sfc_main = {
  components: {
    SopTaskCard,
    PageHeader: components_PageHeader_index.Component,
    EmptyState: components_EmptyState_index.Component,
    ErrorState: components_ErrorState_index.Component,
    Loading: components_Loading_index.Component,
    Skeleton: components_Skeleton_index.Component
  },
  data() {
    return {
      pageLoaded: false,
      loading: false,
      error: false,
      errorMessage: "",
      tasks: []
    };
  },
  onReady() {
    setTimeout(() => {
      this.pageLoaded = true;
    }, 100);
  },
  onLoad() {
    this.loadTasks();
  },
  onPullDownRefresh() {
    this.loadTasks();
    setTimeout(() => {
      common_vendor.index.stopPullDownRefresh();
    }, 1e3);
  },
  methods: {
    async loadTasks() {
      this.loading = true;
      this.error = false;
      try {
        const data = await api_household.getAllSopTasks();
        this.tasks = data || [];
      } catch (error) {
        console.error("加载任务失败:", error);
        this.error = true;
        this.errorMessage = error.message || "数据加载失败，请重试";
      } finally {
        this.loading = false;
      }
    },
    async handleCheckIn(task) {
      const userStore = store_user.useUserStore();
      if (!userStore.isLoggedIn) {
        common_vendor.index.showModal({
          title: "提示",
          content: "请先登录后再执行任务",
          showCancel: false
        });
        return;
      }
      try {
        const result = await api_household.executeSopTask({
          sopTaskId: task.id,
          action: "CHECK_IN"
        });
        common_vendor.index.showToast({
          title: `签到成功，获得${result.pointsEarned}积分！`,
          icon: "success"
        });
        userStore.addPoints(result.pointsEarned);
        this.loadTasks();
      } catch (error) {
        console.error("签到失败:", error);
        if (error.message && error.message.includes("403")) {
          common_vendor.index.showModal({
            title: "提示",
            content: "请先登录后再执行任务",
            showCancel: false
          });
        } else {
          common_vendor.index.showToast({
            title: "签到失败，请重试",
            icon: "none"
          });
        }
      }
    },
    handleArPhoto(task) {
      const userStore = store_user.useUserStore();
      if (!userStore.isLoggedIn) {
        common_vendor.index.showModal({
          title: "提示",
          content: "请先登录后再执行任务",
          showCancel: false
        });
        return;
      }
      common_vendor.index.chooseImage({
        count: 1,
        success: async (res) => {
          const tempFilePath = res.tempFilePaths[0];
          const photoUrl = tempFilePath;
          try {
            const result = await api_household.executeSopTask({
              sopTaskId: task.id,
              action: "AR_PHOTO",
              arPhotoUrl: photoUrl
            });
            common_vendor.index.showToast({
              title: `拍照成功，获得${result.pointsEarned}积分！`,
              icon: "success"
            });
            userStore.addPoints(result.pointsEarned);
            this.loadTasks();
          } catch (error) {
            console.error("拍照失败:", error);
            if (error.message && error.message.includes("403")) {
              common_vendor.index.showModal({
                title: "提示",
                content: "请先登录后再执行任务",
                showCancel: false
              });
            } else {
              common_vendor.index.showToast({
                title: "拍照失败，请重试",
                icon: "none"
              });
            }
          }
        }
      });
    }
  }
};
if (!Array) {
  const _easycom_PageHeader2 = common_vendor.resolveComponent("PageHeader");
  const _easycom_Skeleton2 = common_vendor.resolveComponent("Skeleton");
  const _easycom_ErrorState2 = common_vendor.resolveComponent("ErrorState");
  const _easycom_EmptyState2 = common_vendor.resolveComponent("EmptyState");
  const _easycom_SopTaskCard2 = common_vendor.resolveComponent("SopTaskCard");
  (_easycom_PageHeader2 + _easycom_Skeleton2 + _easycom_ErrorState2 + _easycom_EmptyState2 + _easycom_SopTaskCard2)();
}
const _easycom_PageHeader = () => "../../components/PageHeader/PageHeader.js";
const _easycom_Skeleton = () => "../../components/Skeleton/Skeleton.js";
const _easycom_ErrorState = () => "../../components/ErrorState/ErrorState.js";
const _easycom_EmptyState = () => "../../components/EmptyState/EmptyState.js";
const _easycom_SopTaskCard = () => "../../components/SopTaskCard/SopTaskCard.js";
if (!Math) {
  (_easycom_PageHeader + _easycom_Skeleton + _easycom_ErrorState + _easycom_EmptyState + _easycom_SopTaskCard)();
}
function _sfc_render(_ctx, _cache, $props, $setup, $data, $options) {
  return common_vendor.e({
    a: $data.pageLoaded ? 1 : "",
    b: common_vendor.p({
      title: "家庭防线",
      subtitle: "每日任务，守护家园",
      illustration: "🏠"
    }),
    c: $data.loading
  }, $data.loading ? {
    d: common_vendor.p({
      count: 3,
      ["show-image"]: false
    })
  } : $data.error ? {
    f: common_vendor.o($options.loadTasks),
    g: common_vendor.p({
      icon: "📦",
      title: "加载失败",
      message: $data.errorMessage
    })
  } : $data.tasks.length === 0 ? {
    i: common_vendor.p({
      illustration: "📋",
      title: "暂无任务",
      description: "当前没有可执行的家庭防线任务"
    })
  } : {
    j: common_vendor.f($data.tasks, (task, index, i0) => {
      return {
        a: task.id,
        b: `${0.2 + index * 0.1}s`,
        c: common_vendor.o($options.handleCheckIn, task.id),
        d: common_vendor.o($options.handleArPhoto, task.id),
        e: "99c10a67-4-" + i0,
        f: common_vendor.p({
          task
        })
      };
    }),
    k: $data.pageLoaded ? 1 : ""
  }, {
    e: $data.error,
    h: $data.tasks.length === 0,
    l: $data.pageLoaded ? 1 : ""
  });
}
const MiniProgramPage = /* @__PURE__ */ common_vendor._export_sfc(_sfc_main, [["render", _sfc_render], ["__scopeId", "data-v-99c10a67"]]);
wx.createPage(MiniProgramPage);
