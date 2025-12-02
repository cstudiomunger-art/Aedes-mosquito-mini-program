"use strict";
const common_vendor = require("../../common/vendor.js");
const utils_interactionTesting = require("../../utils/interactionTesting.js");
const _sfc_main = {
  name: "InteractionTestPage",
  data() {
    return {
      testResults: null
    };
  },
  computed: {
    totalPassed() {
      if (!this.testResults || !this.testResults.interaction)
        return 0;
      let total = 0;
      Object.values(this.testResults.interaction).forEach((category) => {
        total += category.passed.length;
      });
      return total;
    },
    totalFailed() {
      if (!this.testResults || !this.testResults.interaction)
        return 0;
      let total = 0;
      Object.values(this.testResults.interaction).forEach((category) => {
        total += category.failed.length;
      });
      return total;
    },
    totalWarnings() {
      if (!this.testResults || !this.testResults.interaction)
        return 0;
      let total = 0;
      Object.values(this.testResults.interaction).forEach((category) => {
        total += category.warnings.length;
      });
      return total;
    }
  },
  methods: {
    runAllTests() {
      common_vendor.index.showLoading({ title: "运行测试中..." });
      setTimeout(() => {
        this.testResults = utils_interactionTesting.runCompleteInteractionTestSuite();
        common_vendor.index.hideLoading();
        common_vendor.index.showToast({
          title: "测试完成",
          icon: "success"
        });
      }, 500);
    },
    runButtonTests() {
      common_vendor.index.showLoading({ title: "运行测试中..." });
      setTimeout(() => {
        this.testResults = {
          interaction: {
            buttonInteractions: utils_interactionTesting.testButtonInteractions()
          }
        };
        common_vendor.index.hideLoading();
        common_vendor.index.showToast({
          title: "测试完成",
          icon: "success"
        });
      }, 500);
    },
    runAnimationTests() {
      common_vendor.index.showLoading({ title: "运行测试中..." });
      setTimeout(() => {
        this.testResults = {
          interaction: {
            pageTransitions: utils_interactionTesting.testPageTransitions()
          }
        };
        common_vendor.index.hideLoading();
        common_vendor.index.showToast({
          title: "测试完成",
          icon: "success"
        });
      }, 500);
    },
    getCategoryName(key) {
      const names = {
        buttonInteractions: "按钮交互",
        cardInteractions: "卡片交互",
        pageTransitions: "页面过渡",
        loadingStates: "加载状态",
        errorDisplays: "错误提示",
        microInteractions: "微交互",
        animationPerformance: "动画性能"
      };
      return names[key] || key;
    },
    showToast(message) {
      common_vendor.index.showToast({
        title: message,
        icon: "success",
        duration: 1500
      });
    },
    showLoading() {
      common_vendor.index.showLoading({
        title: "加载中..."
      });
      setTimeout(() => {
        common_vendor.index.hideLoading();
        common_vendor.index.showToast({
          title: "加载完成",
          icon: "success"
        });
      }, 2e3);
    },
    showError() {
      common_vendor.index.showToast({
        title: "操作失败",
        icon: "error",
        duration: 2e3
      });
    }
  }
};
function _sfc_render(_ctx, _cache, $props, $setup, $data, $options) {
  return common_vendor.e({
    a: common_vendor.o((...args) => $options.runAllTests && $options.runAllTests(...args)),
    b: common_vendor.o((...args) => $options.runButtonTests && $options.runButtonTests(...args)),
    c: common_vendor.o((...args) => $options.runAnimationTests && $options.runAnimationTests(...args)),
    d: $data.testResults
  }, $data.testResults ? {
    e: common_vendor.t($options.totalPassed),
    f: common_vendor.t($options.totalFailed),
    g: common_vendor.t($options.totalWarnings),
    h: common_vendor.f($data.testResults.interaction, (category, key, i0) => {
      return common_vendor.e({
        a: common_vendor.t($options.getCategoryName(key)),
        b: category.passed.length > 0
      }, category.passed.length > 0 ? {
        c: common_vendor.f(category.passed, (test, index, i1) => {
          return {
            a: common_vendor.t(test.test),
            b: common_vendor.t(test.message),
            c: "p-" + index
          };
        })
      } : {}, {
        d: category.failed.length > 0
      }, category.failed.length > 0 ? {
        e: common_vendor.f(category.failed, (test, index, i1) => {
          return {
            a: common_vendor.t(test.test),
            b: common_vendor.t(test.message),
            c: "f-" + index
          };
        })
      } : {}, {
        f: category.warnings.length > 0
      }, category.warnings.length > 0 ? {
        g: common_vendor.f(category.warnings, (test, index, i1) => {
          return {
            a: common_vendor.t(test.test),
            b: common_vendor.t(test.message),
            c: "w-" + index
          };
        })
      } : {}, {
        h: key
      });
    })
  } : {}, {
    i: common_vendor.o(($event) => $options.showToast("主要按钮")),
    j: common_vendor.o(($event) => $options.showToast("次要按钮")),
    k: common_vendor.o(($event) => $options.showToast("卡片点击")),
    l: common_vendor.o((...args) => $options.showLoading && $options.showLoading(...args)),
    m: common_vendor.o((...args) => $options.showError && $options.showError(...args))
  });
}
const MiniProgramPage = /* @__PURE__ */ common_vendor._export_sfc(_sfc_main, [["render", _sfc_render], ["__scopeId", "data-v-f5247233"]]);
wx.createPage(MiniProgramPage);
