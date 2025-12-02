"use strict";
const common_vendor = require("../../common/vendor.js");
const store_user = require("../../store/user.js");
const _sfc_main = {
  name: "ProfilePage",
  data() {
    return {
      statsData: [
        {
          icon: "⭐",
          value: 0,
          label: "积分"
        },
        {
          icon: "✅",
          value: 0,
          label: "已完成"
        },
        {
          icon: "🎯",
          value: 0,
          label: "进行中"
        }
      ],
      functionList: [
        {
          icon: "📝",
          title: "我的上报",
          path: "/pages/patrol/my-reports"
        },
        {
          icon: "🏆",
          title: "我的成就",
          path: "/pages/profile/achievements"
        },
        {
          icon: "📊",
          title: "数据统计",
          path: "/pages/profile/stats"
        },
        {
          icon: "⚙️",
          title: "设置",
          path: "/pages/settings/index"
        },
        {
          icon: "❓",
          title: "帮助与反馈",
          path: "/pages/help/index"
        },
        {
          icon: "ℹ️",
          title: "关于我们",
          path: "/pages/about/index"
        }
      ]
    };
  },
  computed: {
    userInfo() {
      const userStore = store_user.useUserStore();
      return {
        name: userStore.isLoggedIn ? userStore.userNickname : "点击登录",
        status: userStore.isLoggedIn ? `Lv.${userStore.userLevel} 清剿队员` : "登录体验更多功能",
        avatar: userStore.userAvatar
      };
    },
    userPoints() {
      const userStore = store_user.useUserStore();
      return userStore.userPoints;
    }
  },
  onShow() {
    this.updateStats();
  },
  methods: {
    handleLogin() {
      const userStore = store_user.useUserStore();
      if (!userStore.isLoggedIn) {
        common_vendor.index.navigateTo({
          url: "/pages/login/index"
        });
      }
    },
    updateStats() {
      this.statsData[0].value = this.userPoints;
    },
    handleFunctionClick(item) {
      const userStore = store_user.useUserStore();
      const authRequired = ["/pages/patrol/my-reports"];
      if (authRequired.includes(item.path) && !userStore.isLoggedIn) {
        common_vendor.index.navigateTo({ url: "/pages/login/index" });
        return;
      }
      if (item.path) {
        common_vendor.index.navigateTo({
          url: item.path
        });
      } else {
        common_vendor.index.showToast({
          title: "功能开发中",
          icon: "none"
        });
      }
    }
  }
};
function _sfc_render(_ctx, _cache, $props, $setup, $data, $options) {
  return {
    a: $options.userInfo.avatar || "https://mmbiz.qpic.cn/mmbiz/icTdbqWNOwNRna42FI242Lcia07jQodd2FJGIYQfG0LAJGFxM4FbnQP6yfMxBgJ0F3YRqJCJ1aPAK2dQagdusBZg/0",
    b: common_vendor.t($options.userInfo.name),
    c: common_vendor.t($options.userInfo.status),
    d: common_vendor.o((...args) => $options.handleLogin && $options.handleLogin(...args)),
    e: common_vendor.f($data.statsData, (stat, index, i0) => {
      return {
        a: common_vendor.t(stat.icon),
        b: common_vendor.t(stat.value),
        c: common_vendor.t(stat.label),
        d: index
      };
    }),
    f: common_vendor.f($data.functionList, (item, index, i0) => {
      return {
        a: common_vendor.t(item.icon),
        b: common_vendor.t(item.title),
        c: index,
        d: common_vendor.o(($event) => $options.handleFunctionClick(item), index)
      };
    })
  };
}
const MiniProgramPage = /* @__PURE__ */ common_vendor._export_sfc(_sfc_main, [["render", _sfc_render], ["__scopeId", "data-v-f97f9319"]]);
wx.createPage(MiniProgramPage);
