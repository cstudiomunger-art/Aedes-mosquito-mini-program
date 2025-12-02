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
const _sfc_main = {
  components: {
    PageHeader: components_PageHeader_index.Component
  },
  data() {
    return {
      monthlyData: [
        { month: "6月", height: 30 },
        { month: "7月", height: 50 },
        { month: "8月", height: 80 },
        { month: "9月", height: 60 },
        { month: "10月", height: 40 },
        { month: "11月", height: 70 }
      ],
      distribution: [
        { name: "巡逻上报", percentage: 45, color: "#4CAF50" },
        { name: "志愿活动", percentage: 30, color: "#FF9800" },
        { name: "科普学习", percentage: 15, color: "#2196F3" },
        { name: "其他", percentage: 10, color: "#9E9E9E" }
      ]
    };
  },
  computed: {
    userPoints() {
      var _a;
      const userStore = store_user.useUserStore();
      return ((_a = userStore.userInfo) == null ? void 0 : _a.points) || 0;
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
      title: "数据统计",
      subtitle: "你的贡献一目了然",
      illustration: "📊"
    }),
    b: common_vendor.t($options.userPoints),
    c: common_vendor.f($data.monthlyData, (item, index, i0) => {
      return {
        a: item.height + "%",
        b: common_vendor.t(item.month),
        c: index
      };
    }),
    d: common_vendor.f($data.distribution, (item, index, i0) => {
      return {
        a: common_vendor.t(item.name),
        b: common_vendor.t(item.percentage),
        c: item.percentage + "%",
        d: item.color,
        e: index
      };
    })
  };
}
const MiniProgramPage = /* @__PURE__ */ common_vendor._export_sfc(_sfc_main, [["render", _sfc_render], ["__scopeId", "data-v-13913181"]]);
wx.createPage(MiniProgramPage);
