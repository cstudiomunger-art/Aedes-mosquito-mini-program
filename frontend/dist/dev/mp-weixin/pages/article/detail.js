"use strict";
const common_vendor = require("../../common/vendor.js");
const api_article = require("../../api/article.js");
require("../../components/Button/index.js");
require("../../components/Card/index.js");
require("../../components/PageHeader/index.js");
require("../../components/StatusBadge/index.js");
require("../../components/Banner/index.js");
require("../../components/EmptyState/index.js");
const components_ErrorState_index = require("../../components/ErrorState/index.js");
const components_Loading_index = require("../../components/Loading/index.js");
require("../../components/Skeleton/index.js");
require("../../components/Toast/index.js");
require("../../components/OptimizedImage/index.js");
const _sfc_main = {
  components: {
    Loading: components_Loading_index.Component,
    ErrorState: components_ErrorState_index.Component
  },
  data() {
    return {
      id: null,
      loading: true,
      error: false,
      errorMessage: "",
      article: null,
      relatedArticles: [],
      statusBarHeight: 20,
      navOpacity: 0,
      isLiked: false
    };
  },
  onLoad(options) {
    const sysInfo = common_vendor.index.getSystemInfoSync();
    this.statusBarHeight = sysInfo.statusBarHeight;
    if (options.id) {
      this.id = options.id;
      this.loadArticle();
    } else {
      this.error = true;
      this.errorMessage = "参数错误";
      this.loading = false;
    }
  },
  onPageScroll(e) {
    const scrollTop = e.scrollTop;
    if (scrollTop > 100) {
      this.navOpacity = Math.min(1, (scrollTop - 100) / 100);
    } else {
      this.navOpacity = 0;
    }
  },
  methods: {
    async loadArticle() {
      this.loading = true;
      this.error = false;
      try {
        const [detail, related] = await Promise.all([
          api_article.getArticleDetail(this.id),
          api_article.getRelatedArticles(this.id)
        ]);
        this.article = detail;
        this.relatedArticles = related;
      } catch (err) {
        this.error = true;
        this.errorMessage = err.message || "加载失败";
      } finally {
        this.loading = false;
      }
    },
    navigateToArticle(id) {
      common_vendor.index.navigateTo({
        url: `/pages/article/detail?id=${id}`
      });
    },
    goBack() {
      common_vendor.index.navigateBack();
    },
    handleLike() {
      this.isLiked = !this.isLiked;
      common_vendor.index.showToast({
        title: this.isLiked ? "已点赞" : "取消点赞",
        icon: "none"
      });
    }
  }
};
if (!Array) {
  const _easycom_Loading2 = common_vendor.resolveComponent("Loading");
  const _easycom_ErrorState2 = common_vendor.resolveComponent("ErrorState");
  (_easycom_Loading2 + _easycom_ErrorState2)();
}
const _easycom_Loading = () => "../../components/Loading/Loading.js";
const _easycom_ErrorState = () => "../../components/ErrorState/ErrorState.js";
if (!Math) {
  (_easycom_Loading + _easycom_ErrorState)();
}
function _sfc_render(_ctx, _cache, $props, $setup, $data, $options) {
  return common_vendor.e({
    a: $data.statusBarHeight + "px",
    b: $data.navOpacity,
    c: $data.statusBarHeight + 10 + "px",
    d: common_vendor.o((...args) => $options.goBack && $options.goBack(...args)),
    e: $data.loading
  }, $data.loading ? {} : $data.error ? {
    g: common_vendor.o($options.loadArticle),
    h: common_vendor.p({
      title: "加载失败",
      message: $data.errorMessage
    })
  } : $data.article ? common_vendor.e({
    j: $data.article.image,
    k: common_vendor.t($data.article.title),
    l: $data.article.authorAvatar,
    m: common_vendor.t($data.article.author),
    n: common_vendor.t($data.article.date),
    o: common_vendor.t($data.article.readCount),
    p: $data.article.content,
    q: $data.article.tags && $data.article.tags.length
  }, $data.article.tags && $data.article.tags.length ? {
    r: common_vendor.f($data.article.tags, (tag, index, i0) => {
      return {
        a: common_vendor.t(tag),
        b: index
      };
    })
  } : {}, {
    s: $data.relatedArticles.length
  }, $data.relatedArticles.length ? {
    t: common_vendor.f($data.relatedArticles, (item, k0, i0) => {
      return {
        a: item.image,
        b: common_vendor.t(item.title),
        c: common_vendor.t(item.author),
        d: common_vendor.t(item.date),
        e: item.id,
        f: common_vendor.o(($event) => $options.navigateToArticle(item.id), item.id)
      };
    })
  } : {}) : {}, {
    f: $data.error,
    i: $data.article,
    v: $data.article
  }, $data.article ? {
    w: common_vendor.t($data.isLiked ? "❤️" : "🤍"),
    x: common_vendor.t($data.article.likes + ($data.isLiked ? 1 : 0)),
    y: common_vendor.o((...args) => $options.handleLike && $options.handleLike(...args)),
    z: common_vendor.t($data.article.comments)
  } : {});
}
const MiniProgramPage = /* @__PURE__ */ common_vendor._export_sfc(_sfc_main, [["render", _sfc_render], ["__scopeId", "data-v-f894bb81"]]);
_sfc_main.__runtimeHooks = 1;
wx.createPage(MiniProgramPage);
