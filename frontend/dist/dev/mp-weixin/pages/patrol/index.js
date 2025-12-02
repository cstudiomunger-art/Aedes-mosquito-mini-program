"use strict";
const common_vendor = require("../../common/vendor.js");
const api_patrol = require("../../api/patrol.js");
const store_user = require("../../store/user.js");
require("../../components/Button/index.js");
require("../../components/Card/index.js");
const components_PageHeader_index = require("../../components/PageHeader/index.js");
const components_StatusBadge_index = require("../../components/StatusBadge/index.js");
require("../../components/Banner/index.js");
const components_EmptyState_index = require("../../components/EmptyState/index.js");
const components_ErrorState_index = require("../../components/ErrorState/index.js");
const components_Loading_index = require("../../components/Loading/index.js");
const components_Skeleton_index = require("../../components/Skeleton/index.js");
require("../../components/Toast/index.js");
require("../../components/OptimizedImage/index.js");
const _sfc_main = {
  components: {
    PageHeader: components_PageHeader_index.Component,
    StatusBadge: components_StatusBadge_index.Component,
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
      latitude: 39.908823,
      longitude: 116.39747,
      markers: [],
      nearbyPoints: []
    };
  },
  onReady() {
    setTimeout(() => {
      this.pageLoaded = true;
    }, 100);
  },
  onLoad() {
    this.loadLocation();
  },
  onPullDownRefresh() {
    this.loadLocation();
    setTimeout(() => {
      common_vendor.index.stopPullDownRefresh();
    }, 1e3);
  },
  methods: {
    loadLocation() {
      common_vendor.index.getLocation({
        type: "gcj02",
        success: (res) => {
          this.latitude = res.latitude;
          this.longitude = res.longitude;
          this.loadNearbyPoints();
        },
        fail: () => {
          common_vendor.index.showToast({
            title: "获取位置失败",
            icon: "none"
          });
          this.loadNearbyPoints();
        }
      });
    },
    async loadNearbyPoints() {
      this.loading = true;
      this.error = false;
      try {
        const data = await api_patrol.getNearbyPoints(this.latitude, this.longitude, 1e3);
        this.nearbyPoints = data || [];
        this.markers = this.nearbyPoints.map((point) => ({
          id: point.id,
          latitude: point.latitude,
          longitude: point.longitude,
          title: point.description || "孳生地",
          // 使用默认marker，不指定iconPath
          width: 30,
          height: 30
        }));
      } catch (error) {
        console.error("加载附近孳生地失败:", error);
        this.error = true;
        this.errorMessage = error.message || "网络连接失败，请检查网络后重试";
      } finally {
        this.loading = false;
      }
    },
    handleReport() {
      const userStore = store_user.useUserStore();
      if (!userStore.isLoggedIn) {
        common_vendor.index.showModal({
          title: "提示",
          content: "请先登录后再上报孳生地",
          showCancel: false
        });
        return;
      }
      common_vendor.index.navigateTo({
        url: "/pages/patrol/report"
      });
    },
    handleMapTap() {
      this.loadNearbyPoints();
    },
    handlePointClick(point) {
      common_vendor.index.showModal({
        title: "孳生地详情",
        content: point.description || "无描述",
        showCancel: false
      });
    },
    getStatusType(status) {
      const statusMap = {
        "PENDING": "pending",
        "PROCESSING": "info",
        "COMPLETED": "success"
      };
      return statusMap[status] || "info";
    },
    getStatusText(status) {
      const statusMap = {
        "PENDING": "待处理",
        "PROCESSING": "处理中",
        "COMPLETED": "已完成"
      };
      return statusMap[status] || status;
    },
    formatTime(timeStr) {
      if (!timeStr)
        return "";
      const date = new Date(timeStr);
      return `${date.getMonth() + 1}-${date.getDate()} ${date.getHours()}:${date.getMinutes()}`;
    }
  }
};
if (!Array) {
  const _easycom_PageHeader2 = common_vendor.resolveComponent("PageHeader");
  const _easycom_Skeleton2 = common_vendor.resolveComponent("Skeleton");
  const _easycom_ErrorState2 = common_vendor.resolveComponent("ErrorState");
  const _easycom_EmptyState2 = common_vendor.resolveComponent("EmptyState");
  const _easycom_StatusBadge2 = common_vendor.resolveComponent("StatusBadge");
  (_easycom_PageHeader2 + _easycom_Skeleton2 + _easycom_ErrorState2 + _easycom_EmptyState2 + _easycom_StatusBadge2)();
}
const _easycom_PageHeader = () => "../../components/PageHeader/PageHeader.js";
const _easycom_Skeleton = () => "../../components/Skeleton/Skeleton.js";
const _easycom_ErrorState = () => "../../components/ErrorState/ErrorState.js";
const _easycom_EmptyState = () => "../../components/EmptyState/EmptyState.js";
const _easycom_StatusBadge = () => "../../components/StatusBadge/StatusBadge.js";
if (!Math) {
  (_easycom_PageHeader + _easycom_Skeleton + _easycom_ErrorState + _easycom_EmptyState + _easycom_StatusBadge)();
}
function _sfc_render(_ctx, _cache, $props, $setup, $data, $options) {
  return common_vendor.e({
    a: $data.pageLoaded ? 1 : "",
    b: common_vendor.p({
      title: "社区巡逻队",
      subtitle: "发现孳生地，立即上报",
      illustration: "🚶"
    }),
    c: common_vendor.o((...args) => $options.handleReport && $options.handleReport(...args)),
    d: $data.pageLoaded ? 1 : "",
    e: $data.latitude,
    f: $data.longitude,
    g: $data.markers,
    h: common_vendor.o((...args) => $options.handleMapTap && $options.handleMapTap(...args)),
    i: $data.pageLoaded ? 1 : "",
    j: $data.loading
  }, $data.loading ? {
    k: common_vendor.p({
      count: 3
    })
  } : $data.error ? {
    m: common_vendor.o($options.loadNearbyPoints),
    n: common_vendor.p({
      icon: "📡",
      title: "加载失败",
      message: $data.errorMessage
    })
  } : $data.nearbyPoints.length === 0 ? {
    p: common_vendor.p({
      illustration: "📍",
      title: "附近暂无孳生地",
      description: "点击上方按钮上报新的孳生地"
    })
  } : {
    q: common_vendor.f($data.nearbyPoints, (point, index, i0) => {
      return {
        a: point.photoUrl,
        b: "3e931dd3-4-" + i0,
        c: common_vendor.p({
          type: $options.getStatusType(point.status),
          text: $options.getStatusText(point.status)
        }),
        d: common_vendor.t(point.description || "无描述"),
        e: common_vendor.t($options.formatTime(point.createdAt)),
        f: point.id,
        g: `${0.5 + index * 0.1}s`,
        h: common_vendor.o(($event) => $options.handlePointClick(point), point.id)
      };
    }),
    r: $data.pageLoaded ? 1 : ""
  }, {
    l: $data.error,
    o: $data.nearbyPoints.length === 0,
    s: $data.pageLoaded ? 1 : "",
    t: $data.pageLoaded ? 1 : ""
  });
}
const MiniProgramPage = /* @__PURE__ */ common_vendor._export_sfc(_sfc_main, [["render", _sfc_render], ["__scopeId", "data-v-3e931dd3"]]);
wx.createPage(MiniProgramPage);
