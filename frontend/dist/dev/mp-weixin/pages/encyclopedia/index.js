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
const api_article = require("../../api/article.js");
const _sfc_main = {
  components: {
    PageHeader: components_PageHeader_index.Component,
    Loading: components_Loading_index.Component,
    EmptyState: components_EmptyState_index.Component
  },
  data() {
    return {
      loading: true,
      searchKeyword: "",
      currentCategory: "all",
      categories: [
        { label: "全部", value: "all" },
        { label: "伊蚊介绍", value: "intro" },
        { label: "防治方法", value: "prevention" },
        { label: "疾病预防", value: "disease" }
      ],
      articles: []
    };
  },
  onLoad() {
    this.loadArticles();
  },
  methods: {
    async loadArticles() {
      this.loading = true;
      try {
        const res = await api_article.getArticles({
          category: "encyclopedia",
          status: "published",
          keyword: this.searchKeyword,
          page: 1,
          pageSize: 20
        });
        if (res) {
          this.articles = res.content || [];
        }
      } catch (error) {
        console.error("加载失败:", error);
        common_vendor.index.showToast({ title: "加载失败", icon: "none" });
      } finally {
        this.loading = false;
      }
    },
    selectCategory(category) {
      this.currentCategory = category;
      this.loadArticles();
    },
    handleSearch() {
      this.loadArticles();
    },
    navigateToDetail(id) {
      common_vendor.index.navigateTo({ url: `/pages/article/detail?id=${id}` });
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
      title: "伊蚊科普",
      subtitle: "学习防蚊知识",
      illustration: "📖"
    }),
    b: common_vendor.o((...args) => $options.handleSearch && $options.handleSearch(...args)),
    c: $data.searchKeyword,
    d: common_vendor.o(($event) => $data.searchKeyword = $event.detail.value),
    e: common_vendor.f($data.categories, (cat, k0, i0) => {
      return {
        a: common_vendor.t(cat.label),
        b: cat.value,
        c: $data.currentCategory === cat.value ? 1 : "",
        d: common_vendor.o(($event) => $options.selectCategory(cat.value), cat.value)
      };
    }),
    f: $data.loading
  }, $data.loading ? {} : !$data.loading && $data.articles.length === 0 ? {
    h: common_vendor.p({
      icon: "📖",
      message: "暂无科普文章"
    })
  } : {
    i: common_vendor.f($data.articles, (article, k0, i0) => {
      return common_vendor.e({
        a: article.image,
        b: common_vendor.t(article.title),
        c: common_vendor.t(article.author),
        d: common_vendor.t(article.readCount),
        e: article.tags
      }, article.tags ? {
        f: common_vendor.f(article.tags, (tag, k1, i1) => {
          return {
            a: common_vendor.t(tag),
            b: tag
          };
        })
      } : {}, {
        g: article.id,
        h: common_vendor.o(($event) => $options.navigateToDetail(article.id), article.id)
      });
    })
  }, {
    g: !$data.loading && $data.articles.length === 0
  });
}
const MiniProgramPage = /* @__PURE__ */ common_vendor._export_sfc(_sfc_main, [["render", _sfc_render], ["__scopeId", "data-v-df793eae"]]);
wx.createPage(MiniProgramPage);
