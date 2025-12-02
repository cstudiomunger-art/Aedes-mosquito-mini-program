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
      loading: true,
      currentTab: "upcoming",
      tabs: [
        { label: "即将开始", value: "upcoming" },
        { label: "进行中", value: "ongoing" },
        { label: "已结束", value: "finished" }
      ],
      eventList: []
    };
  },
  onLoad() {
    this.loadEvents();
  },
  methods: {
    async loadEvents() {
      this.loading = true;
      try {
        const res = await api_event.getEvents({
          status: this.currentTab === "upcoming" ? "recruiting" : this.currentTab === "ongoing" ? "ongoing" : "finished",
          page: 1,
          pageSize: 20
        });
        if (res) {
          this.eventList = res.content || [];
        }
      } catch (error) {
        console.error("加载活动失败:", error);
        common_vendor.index.showToast({ title: "加载失败", icon: "none" });
      } finally {
        this.loading = false;
      }
    },
    switchTab(tab) {
      this.currentTab = tab;
      this.loadEvents();
    },
    navigateToDetail(id) {
      common_vendor.index.navigateTo({ url: `/pages/event/detail?id=${id}` });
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
      title: "活动报名",
      subtitle: "参与社区活动",
      illustration: "🚩"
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
  }, $data.loading ? {} : !$data.loading && $data.eventList.length === 0 ? {
    e: common_vendor.p({
      icon: "🚩",
      message: "暂无活动"
    })
  } : {
    f: common_vendor.f($data.eventList, (event, k0, i0) => {
      return {
        a: event.coverImage,
        b: common_vendor.t(event.title),
        c: "0378651b-3-" + i0,
        d: common_vendor.p({
          status: event.status
        }),
        e: common_vendor.t(event.description),
        f: common_vendor.t(event.location),
        g: common_vendor.t(event.startTime),
        h: common_vendor.t(event.currentParticipants),
        i: common_vendor.t(event.maxParticipants),
        j: event.id,
        k: common_vendor.o(($event) => $options.navigateToDetail(event.id), event.id)
      };
    })
  }, {
    d: !$data.loading && $data.eventList.length === 0
  });
}
const MiniProgramPage = /* @__PURE__ */ common_vendor._export_sfc(_sfc_main, [["render", _sfc_render], ["__scopeId", "data-v-0378651b"]]);
wx.createPage(MiniProgramPage);
