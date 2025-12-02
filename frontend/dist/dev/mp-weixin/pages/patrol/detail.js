"use strict";
const common_vendor = require("../../common/vendor.js");
const api_patrol = require("../../api/patrol.js");
require("../../components/Button/index.js");
require("../../components/Card/index.js");
const components_PageHeader_index = require("../../components/PageHeader/index.js");
const components_StatusBadge_index = require("../../components/StatusBadge/index.js");
require("../../components/Banner/index.js");
require("../../components/EmptyState/index.js");
const components_ErrorState_index = require("../../components/ErrorState/index.js");
const components_Loading_index = require("../../components/Loading/index.js");
require("../../components/Skeleton/index.js");
require("../../components/Toast/index.js");
require("../../components/OptimizedImage/index.js");
const _sfc_main = {
  components: {
    PageHeader: components_PageHeader_index.Component,
    Loading: components_Loading_index.Component,
    ErrorState: components_ErrorState_index.Component,
    StatusBadge: components_StatusBadge_index.Component
  },
  data() {
    return {
      id: null,
      loading: true,
      error: false,
      errorMessage: "",
      report: null
    };
  },
  onLoad(options) {
    if (options.id) {
      this.id = options.id;
      this.loadDetail();
    } else {
      this.error = true;
      this.errorMessage = "参数错误";
      this.loading = false;
    }
  },
  methods: {
    async loadDetail() {
      this.loading = true;
      this.error = false;
      try {
        const data = await api_patrol.getPointDetail(this.id);
        this.report = data;
      } catch (err) {
        this.error = true;
        this.errorMessage = err.message || "加载详情失败";
      } finally {
        this.loading = false;
      }
    },
    getStatusType(status) {
      const statusMap = {
        "PENDING": "pending",
        "PROCESSING": "info",
        "COMPLETED": "success"
      };
      return statusMap[status] || "default";
    },
    getStatusText(status) {
      const statusMap = {
        "PENDING": "待清理",
        "PROCESSING": "处理中",
        "COMPLETED": "已完成"
      };
      return statusMap[status] || status;
    },
    formatTime(timeStr) {
      if (!timeStr)
        return "";
      const date = new Date(timeStr);
      return `${date.getFullYear()}-${date.getMonth() + 1}-${date.getDate()} ${date.getHours()}:${date.getMinutes()}`;
    },
    previewImage(url) {
      common_vendor.index.previewImage({
        urls: [url]
      });
    },
    handleComplete() {
      common_vendor.index.navigateTo({
        url: `/pages/patrol/complete?pointId=${this.id}`
      });
    }
  }
};
if (!Array) {
  const _easycom_PageHeader2 = common_vendor.resolveComponent("PageHeader");
  const _easycom_Loading2 = common_vendor.resolveComponent("Loading");
  const _easycom_ErrorState2 = common_vendor.resolveComponent("ErrorState");
  const _easycom_StatusBadge2 = common_vendor.resolveComponent("StatusBadge");
  (_easycom_PageHeader2 + _easycom_Loading2 + _easycom_ErrorState2 + _easycom_StatusBadge2)();
}
const _easycom_PageHeader = () => "../../components/PageHeader/PageHeader.js";
const _easycom_Loading = () => "../../components/Loading/Loading.js";
const _easycom_ErrorState = () => "../../components/ErrorState/ErrorState.js";
const _easycom_StatusBadge = () => "../../components/StatusBadge/StatusBadge.js";
if (!Math) {
  (_easycom_PageHeader + _easycom_Loading + _easycom_ErrorState + _easycom_StatusBadge)();
}
function _sfc_render(_ctx, _cache, $props, $setup, $data, $options) {
  return common_vendor.e({
    a: common_vendor.p({
      title: "上报详情",
      illustration: "📄"
    }),
    b: $data.loading
  }, $data.loading ? {} : $data.error ? {
    d: common_vendor.o($options.loadDetail),
    e: common_vendor.p({
      title: "加载失败",
      message: $data.errorMessage
    })
  } : $data.report ? common_vendor.e({
    g: common_vendor.p({
      type: $options.getStatusType($data.report.status),
      text: $options.getStatusText($data.report.status)
    }),
    h: common_vendor.t($options.formatTime($data.report.createdAt)),
    i: $data.report.photoUrl
  }, $data.report.photoUrl ? {
    j: $data.report.photoUrl,
    k: common_vendor.o(($event) => $options.previewImage($data.report.photoUrl))
  } : {}, {
    l: common_vendor.t($data.report.description || "无描述"),
    m: common_vendor.t($data.report.address || "未知地址"),
    n: common_vendor.t($data.report.longitude),
    o: common_vendor.t($data.report.latitude),
    p: $data.report.status === "PENDING"
  }, $data.report.status === "PENDING" ? {
    q: common_vendor.o((...args) => $options.handleComplete && $options.handleComplete(...args))
  } : {}) : {}, {
    c: $data.error,
    f: $data.report
  });
}
const MiniProgramPage = /* @__PURE__ */ common_vendor._export_sfc(_sfc_main, [["render", _sfc_render], ["__scopeId", "data-v-c1472a94"]]);
wx.createPage(MiniProgramPage);
