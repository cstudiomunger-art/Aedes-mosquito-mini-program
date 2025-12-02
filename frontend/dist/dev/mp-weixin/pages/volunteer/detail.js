"use strict";
const common_vendor = require("../../common/vendor.js");
require("../../components/Button/index.js");
require("../../components/Card/index.js");
require("../../components/PageHeader/index.js");
require("../../components/StatusBadge/index.js");
require("../../components/Banner/index.js");
require("../../components/EmptyState/index.js");
require("../../components/ErrorState/index.js");
const components_Loading_index = require("../../components/Loading/index.js");
require("../../components/Skeleton/index.js");
require("../../components/Toast/index.js");
require("../../components/OptimizedImage/index.js");
const store_user = require("../../store/user.js");
const api_volunteer = require("../../api/volunteer.js");
const _sfc_main = {
  components: {
    Loading: components_Loading_index.Component
  },
  data() {
    return {
      loading: true,
      activityId: null,
      activity: null,
      statusBarHeight: 20,
      hasJoined: false
    };
  },
  computed: {
    canJoin() {
      if (!this.activity)
        return false;
      if (this.hasJoined)
        return false;
      if (this.activity.status !== "recruiting")
        return false;
      if (this.activity.currentParticipants >= this.activity.maxParticipants)
        return false;
      return true;
    }
  },
  onLoad(options) {
    this.activityId = options.id;
    this.getSystemInfo();
    this.loadActivity();
  },
  methods: {
    getSystemInfo() {
      const systemInfo = common_vendor.index.getSystemInfoSync();
      this.statusBarHeight = systemInfo.statusBarHeight || 20;
    },
    async loadActivity() {
      this.loading = true;
      try {
        const res = await api_volunteer.getVolunteerActivity(this.activityId);
        if (res) {
          this.activity = res;
          await this.checkJoinStatus();
        }
      } catch (error) {
        console.error("加载失败:", error);
        common_vendor.index.showToast({ title: "加载失败", icon: "none" });
      } finally {
        this.loading = false;
      }
    },
    async checkJoinStatus() {
      try {
        const userStore = store_user.useUserStore();
        const userId = userStore.userId;
        if (!userId)
          return;
        const res = await api_volunteer.checkParticipationStatus(this.activityId, userId);
        if (res) {
          this.hasJoined = true;
        }
      } catch (error) {
      }
    },
    getButtonText() {
      if (this.hasJoined)
        return "已报名";
      if (this.activity.status !== "recruiting")
        return "招募已结束";
      if (this.activity.currentParticipants >= this.activity.maxParticipants)
        return "名额已满";
      return "立即参加";
    },
    async handleJoin() {
      if (!this.canJoin)
        return;
      const userStore = store_user.useUserStore();
      if (!userStore.isLoggedIn) {
        common_vendor.index.navigateTo({ url: "/pages/login/index" });
        return;
      }
      common_vendor.index.showModal({
        title: "确认参加",
        content: "确定要参加此志愿活动吗？",
        success: async (res) => {
          if (res.confirm) {
            try {
              const userId = userStore.userId;
              await api_volunteer.joinActivity(this.activityId, userId);
              this.hasJoined = true;
              common_vendor.index.showToast({ title: "报名成功", icon: "success" });
              this.loadActivity();
            } catch (error) {
              common_vendor.index.showToast({ title: "报名失败", icon: "none" });
            }
          }
        }
      });
    },
    formatTime(time) {
      if (!time)
        return "";
      return time.replace("T", " ").substring(0, 16);
    },
    handleShare() {
      common_vendor.index.showShareMenu();
    },
    goBack() {
      common_vendor.index.navigateBack();
    }
  }
};
if (!Array) {
  const _easycom_Loading2 = common_vendor.resolveComponent("Loading");
  _easycom_Loading2();
}
const _easycom_Loading = () => "../../components/Loading/Loading.js";
if (!Math) {
  _easycom_Loading();
}
function _sfc_render(_ctx, _cache, $props, $setup, $data, $options) {
  return common_vendor.e({
    a: common_vendor.o((...args) => $options.goBack && $options.goBack(...args)),
    b: common_vendor.o((...args) => $options.handleShare && $options.handleShare(...args)),
    c: $data.statusBarHeight + "px",
    d: $data.loading
  }, $data.loading ? {} : $data.activity ? common_vendor.e({
    f: $data.activity.coverImage
  }, $data.activity.coverImage ? {
    g: $data.activity.coverImage
  } : {}, {
    h: common_vendor.t($data.activity.title),
    i: common_vendor.t($data.activity.description),
    j: common_vendor.t($data.activity.serviceHours),
    k: common_vendor.t($data.activity.location),
    l: common_vendor.t($options.formatTime($data.activity.startTime)),
    m: common_vendor.t($options.formatTime($data.activity.endTime)),
    n: common_vendor.t($data.activity.currentParticipants),
    o: common_vendor.t($data.activity.maxParticipants),
    p: $data.activity.description
  }, $data.activity.description ? {
    q: common_vendor.t($data.activity.description)
  } : {}) : {}, {
    e: $data.activity,
    r: $data.statusBarHeight + 44 + "px",
    s: $data.activity
  }, $data.activity ? {
    t: common_vendor.t($data.activity.serviceHours),
    v: common_vendor.t($options.getButtonText()),
    w: !$options.canJoin ? 1 : "",
    x: common_vendor.o((...args) => $options.handleJoin && $options.handleJoin(...args)),
    y: !$options.canJoin
  } : {});
}
const MiniProgramPage = /* @__PURE__ */ common_vendor._export_sfc(_sfc_main, [["render", _sfc_render], ["__scopeId", "data-v-02250deb"]]);
wx.createPage(MiniProgramPage);
