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
      volunteerInfo: null,
      activities: []
    };
  },
  onLoad() {
    this.loadVolunteerInfo();
    this.loadActivities();
  },
  methods: {
    async loadVolunteerInfo() {
      try {
        const userStore = store_user.useUserStore();
        const userId = userStore.userId;
        if (!userId)
          return;
        const res = await api_volunteer.getVolunteerInfo(userId);
        if (res) {
          this.volunteerInfo = res;
        }
      } catch (error) {
        console.error("加载志愿者信息失败", error);
      }
    },
    async loadActivities() {
      this.loading = true;
      try {
        const res = await api_volunteer.getVolunteerActivities({
          status: "recruiting",
          page: 1,
          pageSize: 20
        });
        if (res) {
          this.activities = res.content || [];
        }
      } catch (error) {
        console.error("加载活动失败:", error);
        common_vendor.index.showToast({ title: "加载失败", icon: "none" });
      } finally {
        this.loading = false;
      }
    },
    getStatusText(status) {
      const map = {
        active: "志愿者",
        inactive: "未激活"
      };
      return map[status] || status;
    },
    handleJoinVolunteer() {
      const userStore = store_user.useUserStore();
      if (!userStore.isLoggedIn) {
        common_vendor.index.navigateTo({ url: "/pages/login/index" });
        return;
      }
      common_vendor.index.showModal({
        title: "报名志愿者",
        content: "确认报名成为社区志愿者吗？",
        success: async (res) => {
          if (res.confirm) {
            try {
              const userId = userStore.userId;
              await api_volunteer.registerVolunteer(userId);
              common_vendor.index.showToast({ title: "报名成功", icon: "success" });
              this.loadVolunteerInfo();
            } catch (error) {
              common_vendor.index.showToast({ title: "报名失败", icon: "none" });
            }
          }
        }
      });
    },
    navigateToDetail(id) {
      common_vendor.index.navigateTo({ url: `/pages/volunteer/detail?id=${id}` });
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
      title: "志愿者",
      subtitle: "为社区贡献力量",
      illustration: "🙋"
    }),
    b: $data.volunteerInfo
  }, $data.volunteerInfo ? {
    c: common_vendor.t($options.getStatusText($data.volunteerInfo.status)),
    d: common_vendor.n($data.volunteerInfo.status),
    e: common_vendor.t($data.volunteerInfo.totalHours),
    f: common_vendor.t($data.volunteerInfo.activityCount)
  } : {
    g: common_vendor.o((...args) => $options.handleJoinVolunteer && $options.handleJoinVolunteer(...args))
  }, {
    h: $data.loading
  }, $data.loading ? {} : !$data.loading && $data.activities.length === 0 ? {
    j: common_vendor.p({
      icon: "🙋",
      message: "暂无志愿活动"
    })
  } : {
    k: common_vendor.f($data.activities, (activity, k0, i0) => {
      return {
        a: common_vendor.t(activity.title),
        b: "9c01f5c3-3-" + i0,
        c: common_vendor.p({
          status: activity.status
        }),
        d: common_vendor.t(activity.location),
        e: common_vendor.t(activity.startTime),
        f: common_vendor.t(activity.currentParticipants),
        g: common_vendor.t(activity.maxParticipants),
        h: activity.id,
        i: common_vendor.o(($event) => $options.navigateToDetail(activity.id), activity.id)
      };
    })
  }, {
    i: !$data.loading && $data.activities.length === 0
  });
}
const MiniProgramPage = /* @__PURE__ */ common_vendor._export_sfc(_sfc_main, [["render", _sfc_render], ["__scopeId", "data-v-9c01f5c3"]]);
wx.createPage(MiniProgramPage);
