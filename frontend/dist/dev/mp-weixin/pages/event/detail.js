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
const api_event = require("../../api/event.js");
const _sfc_main = {
  components: {
    Loading: components_Loading_index.Component
  },
  data() {
    return {
      loading: true,
      eventId: null,
      event: null,
      statusBarHeight: 20,
      hasRegistered: false
    };
  },
  computed: {
    canRegister() {
      if (!this.event)
        return false;
      if (this.hasRegistered)
        return false;
      if (this.event.status !== "published")
        return false;
      if (this.event.currentParticipants >= this.event.maxParticipants)
        return false;
      return true;
    }
  },
  onLoad(options) {
    this.eventId = options.id;
    this.getSystemInfo();
    this.loadEvent();
  },
  methods: {
    getSystemInfo() {
      const systemInfo = common_vendor.index.getSystemInfoSync();
      this.statusBarHeight = systemInfo.statusBarHeight || 20;
    },
    async loadEvent() {
      this.loading = true;
      try {
        const res = await api_event.getEvent(this.eventId);
        if (res) {
          this.event = res;
          await this.checkRegistrationStatus();
        }
      } catch (error) {
        console.error("加载失败:", error);
        common_vendor.index.showToast({ title: "加载失败", icon: "none" });
      } finally {
        this.loading = false;
      }
    },
    async checkRegistrationStatus() {
      try {
        const userStore = store_user.useUserStore();
        if (!userStore.isLoggedIn)
          return;
        const res = await api_event.checkRegistrationStatus(this.eventId);
        if (res) {
          this.hasRegistered = res.registered;
        }
      } catch (error) {
      }
    },
    getButtonText() {
      if (this.hasRegistered)
        return "已报名";
      if (this.event.status !== "published")
        return "报名已结束";
      if (this.event.currentParticipants >= this.event.maxParticipants)
        return "名额已满";
      return "立即报名";
    },
    async handleRegister() {
      if (!this.canRegister)
        return;
      const userStore = store_user.useUserStore();
      if (!userStore.isLoggedIn) {
        common_vendor.index.navigateTo({ url: "/pages/login/index" });
        return;
      }
      common_vendor.index.showModal({
        title: "确认报名",
        content: `确定要报名参加"${this.event.title}"吗？`,
        success: async (res) => {
          if (res.confirm) {
            try {
              await api_event.registerEvent(this.eventId);
              this.hasRegistered = true;
              common_vendor.index.showToast({ title: "报名成功", icon: "success" });
              this.loadEvent();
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
  }, $data.loading ? {} : $data.event ? common_vendor.e({
    f: $data.event.coverImage,
    g: common_vendor.t($data.event.category || "活动"),
    h: common_vendor.t($data.event.title),
    i: common_vendor.t($data.event.subtitle || $data.event.description),
    j: common_vendor.t($data.event.currentParticipants),
    k: common_vendor.o((...args) => _ctx.scrollToDetail && _ctx.scrollToDetail(...args)),
    l: common_vendor.t($data.event.location),
    m: common_vendor.t($data.event.startTime),
    n: common_vendor.t($data.event.currentParticipants),
    o: common_vendor.t($data.event.maxParticipants),
    p: $data.event.fee
  }, $data.event.fee ? {
    q: common_vendor.t($data.event.fee)
  } : {}, {
    r: $data.event.content,
    s: $data.event.notes
  }, $data.event.notes ? {
    t: common_vendor.t($data.event.notes)
  } : {}) : {}, {
    e: $data.event,
    v: $data.statusBarHeight + 44 + "px",
    w: $data.event
  }, $data.event ? common_vendor.e({
    x: $data.event.fee
  }, $data.event.fee ? {
    y: common_vendor.t($data.event.fee)
  } : {}, {
    z: common_vendor.t($options.getButtonText()),
    A: !$options.canRegister ? 1 : "",
    B: common_vendor.o((...args) => $options.handleRegister && $options.handleRegister(...args)),
    C: !$options.canRegister
  }) : {});
}
const MiniProgramPage = /* @__PURE__ */ common_vendor._export_sfc(_sfc_main, [["render", _sfc_render], ["__scopeId", "data-v-ac6505ae"]]);
wx.createPage(MiniProgramPage);
