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
const api_faq = require("../../api/faq.js");
const _sfc_main = {
  components: {
    PageHeader: components_PageHeader_index.Component
  },
  data() {
    return {
      loading: false,
      feedbackContent: "",
      faqs: []
    };
  },
  mounted() {
    this.loadFaqs();
  },
  methods: {
    async loadFaqs() {
      const userStore = useUserStore();
      if (!userStore.isLoggedIn) {
        common_vendor.index.showModal({
          title: "需要登录",
          content: "请先登录后再查看帮助",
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
        const res = await api_faq.getActiveFaqs();
        if (res) {
          this.faqs = res.map((faq) => ({
            question: faq.question,
            answer: faq.answer,
            expanded: false
          }));
        }
      } catch (error) {
        console.error("加载FAQ失败:", error);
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
        }
      } finally {
        this.loading = false;
      }
    },
    toggleFaq(index) {
      this.faqs[index].expanded = !this.faqs[index].expanded;
    },
    submitFeedback() {
      if (!this.feedbackContent.trim())
        return;
      common_vendor.index.showLoading({ title: "提交中" });
      setTimeout(() => {
        common_vendor.index.hideLoading();
        common_vendor.index.showToast({ title: "感谢您的反馈", icon: "success" });
        this.feedbackContent = "";
      }, 1e3);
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
      title: "帮助与反馈",
      subtitle: "常见问题与意见反馈",
      illustration: "❓"
    }),
    b: common_vendor.f($data.faqs, (item, index, i0) => {
      return common_vendor.e({
        a: common_vendor.t(item.question),
        b: item.expanded ? 1 : "",
        c: item.expanded
      }, item.expanded ? {
        d: common_vendor.t(item.answer)
      } : {}, {
        e: index,
        f: common_vendor.o(($event) => $options.toggleFaq(index), index)
      });
    }),
    c: $data.feedbackContent,
    d: common_vendor.o(($event) => $data.feedbackContent = $event.detail.value),
    e: common_vendor.t($data.feedbackContent.length),
    f: !$data.feedbackContent.trim(),
    g: common_vendor.o((...args) => $options.submitFeedback && $options.submitFeedback(...args))
  };
}
const MiniProgramPage = /* @__PURE__ */ common_vendor._export_sfc(_sfc_main, [["render", _sfc_render], ["__scopeId", "data-v-f5d4f711"]]);
wx.createPage(MiniProgramPage);
