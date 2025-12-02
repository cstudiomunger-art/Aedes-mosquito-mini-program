"use strict";
const common_vendor = require("../../common/vendor.js");
const utils_visualTesting = require("../../utils/visualTesting.js");
const _sfc_main = {
  name: "VisualTestPage",
  data() {
    return {
      testResults: null
    };
  },
  computed: {
    totalPassed() {
      if (!this.testResults)
        return 0;
      let total = 0;
      if (this.testResults.visual) {
        Object.values(this.testResults.visual).forEach((category) => {
          total += category.passed.length;
        });
      }
      if (this.testResults.accessibility) {
        Object.values(this.testResults.accessibility).forEach((category) => {
          total += category.passed.length;
        });
      }
      return total;
    },
    totalFailed() {
      if (!this.testResults)
        return 0;
      let total = 0;
      if (this.testResults.visual) {
        Object.values(this.testResults.visual).forEach((category) => {
          total += category.failed.length;
        });
      }
      if (this.testResults.accessibility) {
        Object.values(this.testResults.accessibility).forEach((category) => {
          total += category.failed.length;
        });
      }
      return total;
    },
    totalWarnings() {
      if (!this.testResults)
        return 0;
      let total = 0;
      if (this.testResults.visual) {
        Object.values(this.testResults.visual).forEach((category) => {
          total += category.warnings.length;
        });
      }
      if (this.testResults.accessibility) {
        Object.values(this.testResults.accessibility).forEach((category) => {
          total += category.warnings.length;
        });
      }
      return total;
    }
  },
  methods: {
    runAllTests() {
      common_vendor.index.showLoading({ title: "运行测试中..." });
      setTimeout(() => {
        this.testResults = utils_visualTesting.runCompleteTestSuite();
        common_vendor.index.hideLoading();
        common_vendor.index.showToast({
          title: "测试完成",
          icon: "success"
        });
      }, 500);
    },
    runVisualTests() {
      common_vendor.index.showLoading({ title: "运行测试中..." });
      setTimeout(() => {
        this.testResults = {
          visual: utils_visualTesting.runVisualConsistencyTests(),
          accessibility: null
        };
        common_vendor.index.hideLoading();
        common_vendor.index.showToast({
          title: "测试完成",
          icon: "success"
        });
      }, 500);
    },
    runA11yTests() {
      common_vendor.index.showLoading({ title: "运行测试中..." });
      setTimeout(() => {
        this.testResults = {
          visual: null,
          accessibility: utils_visualTesting.runAccessibilityTests()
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
        colorSystem: "色彩系统",
        typography: "字体系统",
        spacing: "间距系统",
        borderRadius: "圆角系统",
        shadows: "阴影系统",
        colorContrast: "颜色对比度",
        touchTargets: "可点击区域",
        textReadability: "文字可读性"
      };
      return names[key] || key;
    }
  }
};
function _sfc_render(_ctx, _cache, $props, $setup, $data, $options) {
  return common_vendor.e({
    a: common_vendor.o((...args) => $options.runAllTests && $options.runAllTests(...args)),
    b: common_vendor.o((...args) => $options.runVisualTests && $options.runVisualTests(...args)),
    c: common_vendor.o((...args) => $options.runA11yTests && $options.runA11yTests(...args)),
    d: $data.testResults
  }, $data.testResults ? common_vendor.e({
    e: common_vendor.t($options.totalPassed),
    f: common_vendor.t($options.totalFailed),
    g: common_vendor.t($options.totalWarnings),
    h: $data.testResults.visual
  }, $data.testResults.visual ? {
    i: common_vendor.f($data.testResults.visual, (category, key, i0) => {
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
    j: $data.testResults.accessibility
  }, $data.testResults.accessibility ? {
    k: common_vendor.f($data.testResults.accessibility, (category, key, i0) => {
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
  } : {}) : {});
}
const MiniProgramPage = /* @__PURE__ */ common_vendor._export_sfc(_sfc_main, [["render", _sfc_render], ["__scopeId", "data-v-e783a87d"]]);
wx.createPage(MiniProgramPage);
