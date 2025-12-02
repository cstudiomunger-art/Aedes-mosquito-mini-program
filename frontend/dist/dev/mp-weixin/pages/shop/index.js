"use strict";
const common_vendor = require("../../common/vendor.js");
require("../../components/Button/index.js");
require("../../components/Card/index.js");
const components_PageHeader_index = require("../../components/PageHeader/index.js");
require("../../components/StatusBadge/index.js");
require("../../components/Banner/index.js");
const components_EmptyState_index = require("../../components/EmptyState/index.js");
require("../../components/ErrorState/index.js");
const components_Loading_index = require("../../components/Loading/index.js");
require("../../components/Skeleton/index.js");
require("../../components/Toast/index.js");
require("../../components/OptimizedImage/index.js");
const store_user = require("../../store/user.js");
const api_shop = require("../../api/shop.js");
const _sfc_main = {
  components: {
    PageHeader: components_PageHeader_index.Component,
    Loading: components_Loading_index.Component,
    EmptyState: components_EmptyState_index.Component
  },
  data() {
    return {
      loading: true,
      userPoints: 0,
      currentCategory: "all",
      productList: [],
      categories: [
        { label: "全部", value: "all" },
        { label: "花卉", value: "flower" },
        { label: "蔬菜", value: "vegetable" },
        { label: "果树", value: "fruit" }
      ]
    };
  },
  onShow() {
    this.loadUserPoints();
    this.loadProducts();
  },
  methods: {
    loadUserPoints() {
      var _a;
      const userStore = store_user.useUserStore();
      this.userPoints = ((_a = userStore.userInfo) == null ? void 0 : _a.points) || 0;
    },
    async loadProducts() {
      this.loading = true;
      try {
        const res = await api_shop.getProducts({
          category: this.currentCategory === "all" ? "" : this.currentCategory,
          status: "available",
          page: 1,
          pageSize: 20
        });
        if (res) {
          this.productList = res.content || [];
        }
      } catch (error) {
        console.error("加载商品失败:", error);
        common_vendor.index.showToast({ title: "加载失败", icon: "none" });
      } finally {
        this.loading = false;
      }
    },
    selectCategory(category) {
      this.currentCategory = category;
      this.loadProducts();
    },
    handleExchange(product) {
      const userStore = store_user.useUserStore();
      if (!userStore.isLoggedIn) {
        common_vendor.index.navigateTo({ url: "/pages/login/index" });
        return;
      }
      if (this.userPoints < product.pointsCost) {
        common_vendor.index.showToast({ title: "积分不足", icon: "none" });
        return;
      }
      common_vendor.index.showModal({
        title: "确认兑换",
        content: `确定消耗 ${product.pointsCost} 积分兑换 "${product.name}" 吗？`,
        success: async (res) => {
          if (res.confirm) {
            try {
              await api_shop.exchangeProduct({
                userId: userStore.userId,
                productId: product.id,
                quantity: 1
              });
              common_vendor.index.showToast({ title: "兑换成功", icon: "success" });
              userStore.deductPoints(product.pointsCost);
              this.userPoints = userStore.userInfo.points;
              this.loadProducts();
            } catch (error) {
              common_vendor.index.showToast({ title: "兑换失败", icon: "none" });
            }
          }
        }
      });
    },
    navigateToDetail(id) {
      common_vendor.index.navigateTo({ url: `/pages/shop/detail?id=${id}` });
    },
    navigateToMyOrders() {
      common_vendor.index.navigateTo({ url: "/pages/shop/my-orders" });
    }
  }
};
if (!Array) {
  const _easycom_PageHeader2 = common_vendor.resolveComponent("PageHeader");
  const _easycom_Loading2 = common_vendor.resolveComponent("Loading");
  const _easycom_EmptyState2 = common_vendor.resolveComponent("EmptyState");
  (_easycom_PageHeader2 + _easycom_Loading2 + _easycom_EmptyState2)();
}
const _easycom_PageHeader = () => "../../components/PageHeader/PageHeader.js";
const _easycom_Loading = () => "../../components/Loading/Loading.js";
const _easycom_EmptyState = () => "../../components/EmptyState/EmptyState.js";
if (!Math) {
  (_easycom_PageHeader + _easycom_Loading + _easycom_EmptyState)();
}
function _sfc_render(_ctx, _cache, $props, $setup, $data, $options) {
  return common_vendor.e({
    a: common_vendor.p({
      title: "种子商城",
      subtitle: "用积分兑换种子",
      illustration: "🌱"
    }),
    b: common_vendor.t($data.userPoints),
    c: common_vendor.o((...args) => $options.navigateToMyOrders && $options.navigateToMyOrders(...args)),
    d: common_vendor.f($data.categories, (cat, k0, i0) => {
      return {
        a: common_vendor.t(cat.label),
        b: cat.value,
        c: $data.currentCategory === cat.value ? 1 : "",
        d: common_vendor.o(($event) => $options.selectCategory(cat.value), cat.value)
      };
    }),
    e: $data.loading
  }, $data.loading ? {} : !$data.loading && $data.productList.length === 0 ? {
    g: common_vendor.p({
      icon: "🌱",
      message: "暂无商品"
    })
  } : {
    h: common_vendor.f($data.productList, (product, k0, i0) => {
      return {
        a: product.image,
        b: common_vendor.t(product.name),
        c: common_vendor.t(product.pointsCost),
        d: common_vendor.t(product.stock),
        e: product.id,
        f: common_vendor.o(($event) => $options.navigateToDetail(product.id), product.id)
      };
    })
  }, {
    f: !$data.loading && $data.productList.length === 0
  });
}
const MiniProgramPage = /* @__PURE__ */ common_vendor._export_sfc(_sfc_main, [["render", _sfc_render], ["__scopeId", "data-v-17bc23ec"]]);
wx.createPage(MiniProgramPage);
