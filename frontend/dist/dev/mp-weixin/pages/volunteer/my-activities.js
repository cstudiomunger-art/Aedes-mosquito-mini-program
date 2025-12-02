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
const api_volunteer = require("../../api/volunteer.js");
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
      stats: null,
      activities: []
    };
  },
  onLoad() {
    this.loadStats();
    this.loadActivities();
  },
  methods: {
    async loadStats() {
      try {
        const userStore = store_user.useUserStore();
        const userId = userStore.userId;
        if (!userId)
          return;
        const res = await api_volunteer.getVolunteerInfo(userId);
        if (res) {
          this.stats = {
            totalHours: res.totalHours || 0,
            activityCount: res.activityCount || 0
          };
        }
      } catch (error) {
        console.error("加载统计失败:", error);
      }
    },
    async loadActivities() {
      this.loading = true;
      try {
        const userStore = store_user.useUserStore();
        const userId = userStore.userId;
        if (!userId) {
          this.loading = false;
          return;
        }
        const [participations, allActivitiesRes] = await Promise.all([
          api_volunteer.getUserParticipations(userId),
          api_volunteer.getVolunteerActivities({ page: 1, pageSize: 100 })
        ]);
        const allActivities = (allActivitiesRes == null ? void 0 : allActivitiesRes.content) || [];
        if (participations) {
          this.activities = participations.map((p) => {
            const activity = allActivities.find((a) => a.id === p.activityId);
            return {
              ...p,
              activityTitle: (activity == null ? void 0 : activity.title) || "未知活动",
              location: (activity == null ? void 0 : activity.location) || "",
              startTime: (activity == null ? void 0 : activity.startTime) || "",
              serviceHours: (activity == null ? void 0 : activity.serviceHours) || 0
            };
          });
        }
      } catch (error) {
        console.error("加载活动失败:", error);
        common_vendor.index.showToast({ title: "加载失败", icon: "none" });
      } finally {
        this.loading = false;
      }
    },
    formatTime(time) {
      if (!time)
        return "";
      return time.replace("T", " ").substring(0, 16);
    },
    navigateToDetail(activityId) {
      common_vendor.index.navigateTo({ url: `/pages/volunteer/detail?id=${activityId}` });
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
      title: "我的志愿记录",
      subtitle: "查看参与的活动",
      illustration: "📋"
    }),
    b: $data.stats
  }, $data.stats ? {
    c: common_vendor.t($data.stats.totalHours),
    d: common_vendor.t($data.stats.activityCount)
  } : {}, {
    e: $data.loading
  }, $data.loading ? {} : !$data.loading && $data.activities.length === 0 ? {
    g: common_vendor.p({
      icon: "📋",
      message: "暂无参与记录"
    })
  } : {
    h: common_vendor.f($data.activities, (item, k0, i0) => {
      return {
        a: common_vendor.t(item.activityTitle),
        b: "25dced11-3-" + i0,
        c: common_vendor.p({
          status: item.status
        }),
        d: common_vendor.t(item.location),
        e: common_vendor.t($options.formatTime(item.startTime)),
        f: common_vendor.t(item.serviceHours),
        g: item.id,
        h: common_vendor.o(($event) => $options.navigateToDetail(item.activityId), item.id)
      };
    })
  }, {
    f: !$data.loading && $data.activities.length === 0
  });
}
const MiniProgramPage = /* @__PURE__ */ common_vendor._export_sfc(_sfc_main, [["render", _sfc_render], ["__scopeId", "data-v-25dced11"]]);
wx.createPage(MiniProgramPage);
