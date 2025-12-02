"use strict";
const common_vendor = require("../../common/vendor.js");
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
const store_user = require("../../store/user.js");
const api_event = require("../../api/event.js");
const _sfc_main = {
  components: {
    PageHeader: components_PageHeader_index.Component,
    Loading: components_Loading_index.Component,
    EmptyState: components_EmptyState_index.Component,
    StatusBadge: components_StatusBadge_index.Component
  },
  data() {
    return {
      currentTab: 0,
      tabs: ["全部", "已报名", "已参加", "已取消"],
      loading: true,
      registrations: []
    };
  },
  computed: {
    filteredRegistrations() {
      if (this.currentTab === 0)
        return this.registrations;
      const statusMap = {
        1: "REGISTERED",
        2: "ATTENDED",
        3: "CANCELLED"
      };
      const targetStatus = statusMap[this.currentTab];
      return this.registrations.filter((item) => item.status === targetStatus);
    }
  },
  onLoad() {
    this.loadRegistrations();
  },
  methods: {
    async loadRegistrations() {
      this.loading = true;
      try {
        const userStore = store_user.useUserStore();
        const userId = userStore.userId;
        if (!userId)
          return;
        const res = await api_event.getMyRegistrations(userId);
        if (res) {
          this.registrations = res;
        }
      } catch (error) {
        console.error("加载失败:", error);
        common_vendor.index.showToast({ title: "加载失败", icon: "none" });
      } finally {
        this.loading = false;
      }
    },
    switchTab(index) {
      this.currentTab = index;
    },
    getStatusText(status) {
      const map = {
        "REGISTERED": "已报名",
        "ATTENDED": "已参加",
        "CANCELLED": "已取消"
      };
      return map[status] || status;
    },
    formatTime(time) {
      if (!time)
        return "";
      return time.replace("T", " ").substring(0, 16);
    },
    handleCancel(item) {
      common_vendor.index.showModal({
        title: "取消报名",
        content: "确定要取消报名吗？",
        success: async (res) => {
          if (res.confirm) {
            try {
              await api_event.cancelRegistration(item.id);
              common_vendor.index.showToast({ title: "取消成功", icon: "success" });
              this.loadRegistrations();
            } catch (error) {
              common_vendor.index.showToast({ title: "取消失败", icon: "none" });
            }
          }
        }
      });
    },
    navigateToDetail(eventId) {
      common_vendor.index.navigateTo({ url: `/pages/event/detail?id=${eventId}` });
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
      title: "我的报名",
      subtitle: "查看报名记录",
      illustration: "📋"
    }),
    b: common_vendor.f($data.tabs, (tab, k0, i0) => {
      return {
        a: common_vendor.t(tab.label),
        b: tab.value,
        c: $data.currentTab === tab.value ? 1 : "",
        d: common_vendor.o(($event) => $options.switchTab(tab.value), tab.value)
      };
    }),
    c: $data.loading
  }, $data.loading ? {} : !$data.loading && $data.registrations.length === 0 ? {
    e: common_vendor.p({
      icon: "📋",
      message: "暂无报名记录"
    })
  } : {
    f: common_vendor.f($data.registrations, (item, k0, i0) => {
      return common_vendor.e({
        a: common_vendor.t(item.eventTitle),
        b: "48bc5740-3-" + i0,
        c: common_vendor.p({
          status: item.status
        }),
        d: common_vendor.t(item.location),
        e: common_vendor.t(item.startTime),
        f: common_vendor.t(item.registerTime),
        g: item.status === "registered" && item.canCancel
      }, item.status === "registered" && item.canCancel ? {
        h: common_vendor.o(($event) => $options.handleCancel(item), item.id)
      } : {}, {
        i: item.id,
        j: common_vendor.o(($event) => $options.navigateToDetail(item.eventId), item.id)
      });
    })
  }, {
    d: !$data.loading && $data.registrations.length === 0
  });
}
const MiniProgramPage = /* @__PURE__ */ common_vendor._export_sfc(_sfc_main, [["render", _sfc_render], ["__scopeId", "data-v-48bc5740"]]);
wx.createPage(MiniProgramPage);
