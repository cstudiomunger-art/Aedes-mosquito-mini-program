"use strict";
const common_vendor = require("../../common/vendor.js");
require("../../components/Button/index.js");
require("../../components/Card/index.js");
const components_PageHeader_index = require("../../components/PageHeader/index.js");
require("../../components/StatusBadge/index.js");
require("../../components/Banner/index.js");
require("../../components/EmptyState/index.js");
require("../../components/ErrorState/index.js");
require("../../components/Loading/index.js");
require("../../components/Skeleton/index.js");
require("../../components/Toast/index.js");
require("../../components/OptimizedImage/index.js");
const store_user = require("../../store/user.js");
const api_achievement = require("../../api/achievement.js");
const _sfc_main = {
  components: {
    PageHeader: components_PageHeader_index.Component
  },
  data() {
    return {
      loading: false,
      achievements: [],
      badges: []
    };
  },
  computed: {
    totalPoints() {
      var _a;
      const userStore = store_user.useUserStore();
      return ((_a = userStore.userInfo) == null ? void 0 : _a.points) || 0;
    }
  },
  mounted() {
    this.loadAchievements();
  },
  methods: {
    async loadAchievements() {
      const userStore = store_user.useUserStore();
      if (!userStore.isLoggedIn) {
        common_vendor.index.showModal({
          title: "需要登录",
          content: "请先登录后再查看成就",
          confirmText: "去登录",
          success: (res) => {
            if (res.confirm) {
              common_vendor.index.navigateTo({ url: "/pages/login/index" });
            }
          }
        });
        return;
      }
      this.loading = true;
      try {
        const res = await api_achievement.getActiveAchievements();
        if (res) {
          this.badges = res.map((achievement) => ({
            id: achievement.id,
            name: achievement.name,
            icon: achievement.icon,
            unlocked: false,
            // TODO: 从 user_achievements 表获取解锁状态
            desc: achievement.description,
            condition: achievement.unlockCondition,
            points: achievement.points
          }));
        }
      } catch (error) {
        console.error("加载成就失败:", error);
        if (error.message && error.message.includes("403")) {
          common_vendor.index.showModal({
            title: "需要登录",
            content: "登录已过期，请重新登录",
            confirmText: "去登录",
            success: (res) => {
              if (res.confirm) {
                common_vendor.index.navigateTo({ url: "/pages/login/index" });
              }
            }
          });
        } else {
          common_vendor.index.showToast({ title: "加载失败", icon: "none" });
        }
      } finally {
        this.loading = false;
      }
    },
    showBadgeDetail(badge) {
      common_vendor.index.showModal({
        title: badge.name,
        content: `${badge.desc}

解锁条件：${badge.condition}
奖励积分：${badge.points}

${badge.unlocked ? "🎉 已达成！" : "🔒 继续加油！"}`,
        showCancel: false,
        confirmText: "知道了"
      });
    }
  }
};
if (!Array) {
  const _easycom_PageHeader2 = common_vendor.resolveComponent("PageHeader");
  _easycom_PageHeader2();
}
const _easycom_PageHeader = () => "../../components/PageHeader/PageHeader.js";
if (!Math) {
  _easycom_PageHeader();
}
function _sfc_render(_ctx, _cache, $props, $setup, $data, $options) {
  return {
    a: common_vendor.p({
      title: "我的成就",
      subtitle: "记录你的每一次贡献",
      illustration: "🏆"
    }),
    b: common_vendor.t($data.achievements.length),
    c: common_vendor.t($options.totalPoints),
    d: common_vendor.f($data.badges, (badge, k0, i0) => {
      return {
        a: common_vendor.t(badge.icon),
        b: common_vendor.t(badge.name),
        c: common_vendor.t(badge.unlocked ? "已获得" : "未解锁"),
        d: badge.id,
        e: !badge.unlocked ? 1 : "",
        f: common_vendor.o(($event) => $options.showBadgeDetail(badge), badge.id)
      };
    })
  };
}
const MiniProgramPage = /* @__PURE__ */ common_vendor._export_sfc(_sfc_main, [["render", _sfc_render], ["__scopeId", "data-v-ac56e6dd"]]);
wx.createPage(MiniProgramPage);
