"use strict";
const common_vendor = require("../../common/vendor.js");
require("../../components/Button/index.js");
require("../../components/Card/index.js");
require("../../components/PageHeader/index.js");
require("../../components/StatusBadge/index.js");
require("../../components/Banner/index.js");
const components_EmptyState_index = require("../../components/EmptyState/index.js");
require("../../components/ErrorState/index.js");
require("../../components/Loading/index.js");
require("../../components/Skeleton/index.js");
require("../../components/Toast/index.js");
require("../../components/OptimizedImage/index.js");
const _sfc_main = {
  components: {
    EmptyState: components_EmptyState_index.Component
  },
  data() {
    return {
      pageLoaded: false,
      currentCategory: "all",
      categories: [
        { key: "all", name: "全部" },
        { key: "patrol", name: "巡逻" },
        { key: "household", name: "家庭" },
        { key: "achievement", name: "成就" }
      ],
      badges: [
        {
          id: 1,
          name: "首次巡逻",
          description: "完成第一次孳生地上报",
          icon: "https://picsum.photos/100/100?random=badge",
          category: "patrol",
          unlocked: true,
          unlockedAt: "2024-01-15",
          requirement: ""
        },
        {
          id: 2,
          name: "巡逻达人",
          description: "完成10次孳生地上报",
          icon: "https://picsum.photos/100/100?random=badge",
          category: "patrol",
          unlocked: true,
          unlockedAt: "2024-02-20",
          requirement: ""
        },
        {
          id: 3,
          name: "家庭卫士",
          description: "完成家庭防线任务",
          icon: "https://picsum.photos/100/100?random=badge",
          category: "household",
          unlocked: false,
          unlockedAt: "",
          requirement: "完成5次家庭防线任务"
        },
        {
          id: 4,
          name: "清理专家",
          description: "完成50次孳生地清理",
          icon: "https://picsum.photos/100/100?random=badge",
          category: "achievement",
          unlocked: false,
          unlockedAt: "",
          requirement: "完成50次孳生地清理"
        },
        {
          id: 5,
          name: "社区英雄",
          description: "获得100积分",
          icon: "https://picsum.photos/100/100?random=badge",
          category: "achievement",
          unlocked: true,
          unlockedAt: "2024-03-10",
          requirement: ""
        }
      ]
    };
  },
  computed: {
    totalBadges() {
      return this.badges.length;
    },
    unlockedBadges() {
      return this.badges.filter((b) => b.unlocked).length;
    },
    lockedBadges() {
      return this.badges.filter((b) => !b.unlocked).length;
    },
    filteredBadges() {
      if (this.currentCategory === "all") {
        return this.badges;
      }
      return this.badges.filter((b) => b.category === this.currentCategory);
    }
  },
  onReady() {
    setTimeout(() => {
      this.pageLoaded = true;
    }, 100);
  },
  methods: {
    switchCategory(key) {
      this.currentCategory = key;
    },
    viewBadgeDetail(badge) {
      if (!badge.unlocked) {
        common_vendor.index.showToast({
          title: badge.requirement,
          icon: "none",
          duration: 2e3
        });
        return;
      }
      common_vendor.index.showModal({
        title: badge.name,
        content: badge.description,
        showCancel: false
      });
    }
  }
};
if (!Array) {
  const _easycom_EmptyState2 = common_vendor.resolveComponent("EmptyState");
  _easycom_EmptyState2();
}
const _easycom_EmptyState = () => "../../components/EmptyState/EmptyState.js";
if (!Math) {
  _easycom_EmptyState();
}
function _sfc_render(_ctx, _cache, $props, $setup, $data, $options) {
  return common_vendor.e({
    a: $data.pageLoaded ? 1 : "",
    b: common_vendor.t($options.totalBadges),
    c: common_vendor.t($options.unlockedBadges),
    d: common_vendor.t($options.lockedBadges),
    e: $data.pageLoaded ? 1 : "",
    f: common_vendor.f($data.categories, (category, index, i0) => {
      return {
        a: common_vendor.t(category.name),
        b: index,
        c: $data.currentCategory === category.key ? 1 : "",
        d: `${0.4 + index * 0.1}s`,
        e: common_vendor.o(($event) => $options.switchCategory(category.key), index)
      };
    }),
    g: $data.pageLoaded ? 1 : "",
    h: $data.pageLoaded ? 1 : "",
    i: common_vendor.f($options.filteredBadges, (badge, index, i0) => {
      return common_vendor.e({
        a: badge.unlocked
      }, badge.unlocked ? {
        b: badge.icon
      } : {}, {
        c: common_vendor.t(badge.name),
        d: common_vendor.t(badge.description),
        e: badge.unlocked
      }, badge.unlocked ? {
        f: common_vendor.t(badge.unlockedAt)
      } : {
        g: common_vendor.t(badge.requirement)
      }, {
        h: badge.unlocked
      }, badge.unlocked ? {} : {}, {
        i: index,
        j: !badge.unlocked ? 1 : "",
        k: `${0.5 + index * 0.1}s`,
        l: common_vendor.o(($event) => $options.viewBadgeDetail(badge), index)
      });
    }),
    j: $data.pageLoaded ? 1 : "",
    k: $options.filteredBadges.length === 0
  }, $options.filteredBadges.length === 0 ? {
    l: common_vendor.p({
      illustration: "🏆",
      title: "暂无徽章",
      description: "完成任务即可获得徽章"
    })
  } : {}, {
    m: $data.pageLoaded ? 1 : ""
  });
}
const MiniProgramPage = /* @__PURE__ */ common_vendor._export_sfc(_sfc_main, [["render", _sfc_render], ["__scopeId", "data-v-43b58b1a"]]);
wx.createPage(MiniProgramPage);
