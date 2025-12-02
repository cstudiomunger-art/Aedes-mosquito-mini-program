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
require("../../components/ErrorState/index.js");
const components_Loading_index = require("../../components/Loading/index.js");
require("../../components/Skeleton/index.js");
require("../../components/Toast/index.js");
require("../../components/OptimizedImage/index.js");
const _sfc_main = {
  components: {
    PageHeader: components_PageHeader_index.Component,
    EmptyState: components_EmptyState_index.Component,
    Loading: components_Loading_index.Component,
    StatusBadge: components_StatusBadge_index.Component
  },
  data() {
    return {
      loading: false,
      reports: [],
      page: 0,
      size: 20
    };
  },
  computed: {
    userStore() {
      return store_user.useUserStore();
    }
  },
  onLoad() {
    if (!this.userStore.isLoggedIn) {
      common_vendor.index.showModal({
        title: "提示",
        content: "请先登录",
        showCancel: false,
        success: () => {
          common_vendor.index.navigateBack();
        }
      });
      return;
    }
    this.loadReports();
  },
  onPullDownRefresh() {
    this.page = 0;
    this.loadReports();
    setTimeout(() => {
      common_vendor.index.stopPullDownRefresh();
    }, 1e3);
  },
  methods: {
    async loadReports() {
      this.loading = true;
      try {
        const data = await api_patrol.getMyReports(this.page, this.size);
        if (this.page === 0) {
          this.reports = data.content || [];
        } else {
          this.reports = [...this.reports, ...data.content || []];
        }
      } catch (error) {
        console.error("加载上报列表失败:", error);
        common_vendor.index.showToast({
          title: "加载失败",
          icon: "none"
        });
      } finally {
        this.loading = false;
      }
    },
    handleReportClick(report) {
      if (report.status === "PENDING") {
        common_vendor.index.navigateTo({
          url: `/pages/patrol/complete?pointId=${report.id}`
        });
      } else {
        common_vendor.index.navigateTo({
          url: `/pages/patrol/detail?id=${report.id}`
        });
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
      return `${date.getMonth() + 1}-${date.getDate()} ${date.getHours()}:${date.getMinutes()}`;
    }
  }
};
if (!Array) {
  const _easycom_PageHeader2 = common_vendor.resolveComponent("PageHeader");
  const _easycom_Loading2 = common_vendor.resolveComponent("Loading");
  const _easycom_EmptyState2 = common_vendor.resolveComponent("EmptyState");
  const _easycom_StatusBadge2 = common_vendor.resolveComponent("StatusBadge");
  (_easycom_PageHeader2 + _easycom_Loading2 + _easycom_EmptyState2 + _easycom_StatusBadge2)();
}
const _easycom_PageHeader = () => "../../components/PageHeader/PageHeader.js";
const _easycom_Loading = () => "../../components/Loading/Loading.js";
const _easycom_EmptyState = () => "../../components/EmptyState/EmptyState.js";
const _easycom_StatusBadge = () => "../../components/StatusBadge/StatusBadge.js";
if (!Math) {
  (_easycom_PageHeader + _easycom_Loading + _easycom_EmptyState + _easycom_StatusBadge)();
}
function _sfc_render(_ctx, _cache, $props, $setup, $data, $options) {
  return common_vendor.e({
    a: common_vendor.p({
      title: "我的上报",
      illustration: "📝"
    }),
    b: $data.loading
  }, $data.loading ? {} : $data.reports.length === 0 ? {
    d: common_vendor.p({
      illustration: "📭",
      title: "暂无上报记录",
      description: "您还没有上报过任何孳生地"
    })
  } : {
    e: common_vendor.f($data.reports, (report, index, i0) => {
      return common_vendor.e({
        a: report.photoUrl,
        b: "96a24606-3-" + i0,
        c: common_vendor.p({
          type: $options.getStatusType(report.status),
          text: $options.getStatusText(report.status)
        }),
        d: common_vendor.t($options.formatTime(report.createdAt)),
        e: common_vendor.t(report.description || "无描述"),
        f: common_vendor.t(report.address || "未知地址"),
        g: report.status === "PENDING"
      }, report.status === "PENDING" ? {} : {}, {
        h: report.id,
        i: `${index * 0.1}s`,
        j: common_vendor.o(($event) => $options.handleReportClick(report), report.id)
      });
    }),
    f: !$data.loading ? 1 : ""
  }, {
    c: $data.reports.length === 0
  });
}
const MiniProgramPage = /* @__PURE__ */ common_vendor._export_sfc(_sfc_main, [["render", _sfc_render], ["__scopeId", "data-v-96a24606"]]);
wx.createPage(MiniProgramPage);
