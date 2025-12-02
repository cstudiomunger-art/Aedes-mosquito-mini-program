"use strict";
const common_vendor = require("../../common/vendor.js");
const utils_accessibilityTesting = require("../../utils/accessibilityTesting.js");
const _sfc_main = {
  name: "AccessibilityTest",
  data() {
    return {
      testResults: {
        summary: {
          total: 0,
          passed: 0,
          failed: 0,
          passRate: "0"
        },
        colorContrast: {
          total: 0,
          passed: 0,
          failed: 0,
          results: []
        },
        touchTargets: {
          total: 0,
          passed: 0,
          failed: 0,
          results: []
        },
        textReadability: {
          total: 0,
          passed: 0,
          failed: 0,
          results: []
        }
      },
      expandedSections: {
        contrast: true,
        touch: true,
        readability: true
      }
    };
  },
  onLoad() {
    this.runTests();
  },
  methods: {
    // 运行测试
    runTests() {
      common_vendor.index.showLoading({
        title: "运行测试中..."
      });
      setTimeout(() => {
        this.testResults = utils_accessibilityTesting.runAccessibilityTests();
        common_vendor.index.hideLoading();
        common_vendor.index.showToast({
          title: "测试完成",
          icon: "success"
        });
      }, 500);
    },
    // 切换分类展开/收起
    toggleSection(section) {
      this.expandedSections[section] = !this.expandedSections[section];
    },
    // 导出报告
    exportReport() {
      const report = utils_accessibilityTesting.generateAccessibilityReport(this.testResults);
      common_vendor.index.showModal({
        title: "测试报告",
        content: "报告已生成，查看控制台获取完整报告",
        confirmText: "复制摘要",
        success: (res) => {
          if (res.confirm) {
            const summary = `可访问性测试结果
总计: ${this.testResults.summary.total}
通过: ${this.testResults.summary.passed}
失败: ${this.testResults.summary.failed}
通过率: ${this.testResults.summary.passRate}%`;
            common_vendor.index.setClipboardData({
              data: summary,
              success: () => {
                common_vendor.index.showToast({
                  title: "已复制到剪贴板",
                  icon: "success"
                });
              }
            });
          }
        }
      });
      console.log("=== 可访问性测试报告 ===");
      console.log(report);
    }
  }
};
function _sfc_render(_ctx, _cache, $props, $setup, $data, $options) {
  return common_vendor.e({
    a: common_vendor.t($data.testResults.summary.total),
    b: common_vendor.t($data.testResults.summary.passed),
    c: common_vendor.t($data.testResults.summary.failed),
    d: common_vendor.t($data.testResults.summary.passRate),
    e: common_vendor.t($data.testResults.colorContrast.passed),
    f: common_vendor.t($data.testResults.colorContrast.total),
    g: $data.testResults.colorContrast.failed === 0 ? 1 : "",
    h: common_vendor.t($data.expandedSections.contrast ? "▼" : "▶"),
    i: common_vendor.o(($event) => $options.toggleSection("contrast")),
    j: $data.expandedSections.contrast
  }, $data.expandedSections.contrast ? {
    k: common_vendor.f($data.testResults.colorContrast.results, (test, index, i0) => {
      return {
        a: common_vendor.t(test.passes ? "✅" : "❌"),
        b: common_vendor.t(test.name),
        c: common_vendor.t(test.component),
        d: test.foreground,
        e: common_vendor.t(test.foreground),
        f: test.background,
        g: common_vendor.t(test.background),
        h: common_vendor.t(test.ratio),
        i: test.passes ? 1 : "",
        j: !test.passes ? 1 : "",
        k: common_vendor.t(test.required),
        l: common_vendor.t(test.level),
        m: common_vendor.t(test.size === "large" ? "大文字" : "普通文字"),
        n: index,
        o: test.passes ? 1 : "",
        p: !test.passes ? 1 : ""
      };
    })
  } : {}, {
    l: common_vendor.t($data.testResults.touchTargets.passed),
    m: common_vendor.t($data.testResults.touchTargets.total),
    n: $data.testResults.touchTargets.failed === 0 ? 1 : "",
    o: common_vendor.t($data.expandedSections.touch ? "▼" : "▶"),
    p: common_vendor.o(($event) => $options.toggleSection("touch")),
    q: $data.expandedSections.touch
  }, $data.expandedSections.touch ? {
    r: common_vendor.f($data.testResults.touchTargets.results, (test, index, i0) => {
      return {
        a: common_vendor.t(test.passes ? "✅" : "❌"),
        b: common_vendor.t(test.name),
        c: common_vendor.t(test.component),
        d: common_vendor.t(test.description),
        e: common_vendor.t(test.actualWidth),
        f: common_vendor.t(test.actualHeight),
        g: test.passes ? 1 : "",
        h: common_vendor.t(test.minWidth),
        i: common_vendor.t(test.minHeight),
        j: common_vendor.t(test.heightPasses ? "✓" : "✗"),
        k: common_vendor.t(test.widthPasses ? "✓" : "✗"),
        l: index,
        m: test.passes ? 1 : "",
        n: !test.passes ? 1 : ""
      };
    })
  } : {}, {
    s: common_vendor.t($data.testResults.textReadability.passed),
    t: common_vendor.t($data.testResults.textReadability.total),
    v: $data.testResults.textReadability.failed === 0 ? 1 : "",
    w: common_vendor.t($data.expandedSections.readability ? "▼" : "▶"),
    x: common_vendor.o(($event) => $options.toggleSection("readability")),
    y: $data.expandedSections.readability
  }, $data.expandedSections.readability ? {
    z: common_vendor.f($data.testResults.textReadability.results, (test, index, i0) => {
      return {
        a: common_vendor.t(test.passes ? "✅" : "❌"),
        b: common_vendor.t(test.name),
        c: common_vendor.t(test.component),
        d: common_vendor.t(test.fontSize),
        e: test.fontSizePasses ? 1 : "",
        f: common_vendor.t(test.minFontSize),
        g: common_vendor.t(test.fontSizePasses ? "✓" : "✗"),
        h: common_vendor.t(test.lineHeight),
        i: test.lineHeightPasses ? 1 : "",
        j: common_vendor.t(test.minLineHeight),
        k: common_vendor.t(test.lineHeightPasses ? "✓" : "✗"),
        l: common_vendor.t(test.fontWeight),
        m: index,
        n: test.passes ? 1 : "",
        o: !test.passes ? 1 : ""
      };
    })
  } : {}, {
    A: common_vendor.o((...args) => $options.exportReport && $options.exportReport(...args)),
    B: common_vendor.o((...args) => $options.runTests && $options.runTests(...args))
  });
}
const MiniProgramPage = /* @__PURE__ */ common_vendor._export_sfc(_sfc_main, [["render", _sfc_render], ["__scopeId", "data-v-b7d35064"]]);
wx.createPage(MiniProgramPage);
