"use strict";
function hexToRgb(hex) {
  hex = hex.replace("#", "");
  if (hex.length === 3) {
    hex = hex.split("").map((char) => char + char).join("");
  }
  const r = parseInt(hex.substring(0, 2), 16);
  const g = parseInt(hex.substring(2, 4), 16);
  const b = parseInt(hex.substring(4, 6), 16);
  return { r, g, b };
}
function getRelativeLuminance(rgb) {
  const { r, g, b } = rgb;
  const rsRGB = r / 255;
  const gsRGB = g / 255;
  const bsRGB = b / 255;
  const rLinear = rsRGB <= 0.03928 ? rsRGB / 12.92 : Math.pow((rsRGB + 0.055) / 1.055, 2.4);
  const gLinear = gsRGB <= 0.03928 ? gsRGB / 12.92 : Math.pow((gsRGB + 0.055) / 1.055, 2.4);
  const bLinear = bsRGB <= 0.03928 ? bsRGB / 12.92 : Math.pow((bsRGB + 0.055) / 1.055, 2.4);
  return 0.2126 * rLinear + 0.7152 * gLinear + 0.0722 * bLinear;
}
function calculateContrastRatio(color1, color2) {
  const rgb1 = hexToRgb(color1);
  const rgb2 = hexToRgb(color2);
  const l1 = getRelativeLuminance(rgb1);
  const l2 = getRelativeLuminance(rgb2);
  const lighter = Math.max(l1, l2);
  const darker = Math.min(l1, l2);
  return (lighter + 0.05) / (darker + 0.05);
}
function checkWCAGCompliance(ratio, level = "AA", size = "normal") {
  const requirements = {
    AA: {
      normal: 4.5,
      // 普通文字需要4.5:1
      large: 3
      // 大文字需要3:1
    },
    AAA: {
      normal: 7,
      // 普通文字需要7:1
      large: 4.5
      // 大文字需要4.5:1
    }
  };
  const required = requirements[level][size];
  const passes = ratio >= required;
  return {
    ratio: ratio.toFixed(2),
    required: required.toFixed(2),
    passes,
    level,
    size
  };
}
const colorContrastTests = [
  // 主要按钮
  {
    name: "主要按钮 - 文字/背景",
    foreground: "#FFFFFF",
    background: "#7CB342",
    size: "normal",
    level: "AA",
    component: "Button (Primary)"
  },
  {
    name: "次要按钮 - 文字/背景",
    foreground: "#7CB342",
    background: "#FFFFFF",
    size: "normal",
    level: "AA",
    component: "Button (Secondary)"
  },
  // 文字颜色
  {
    name: "主要文字 - 白色背景",
    foreground: "#212121",
    background: "#FFFFFF",
    size: "normal",
    level: "AA",
    component: "Text (Primary)"
  },
  {
    name: "次要文字 - 白色背景",
    foreground: "#757575",
    background: "#FFFFFF",
    size: "normal",
    level: "AA",
    component: "Text (Secondary)"
  },
  {
    name: "主要文字 - 浅色背景",
    foreground: "#212121",
    background: "#F5F5F5",
    size: "normal",
    level: "AA",
    component: "Text on Background"
  },
  // 状态徽章
  {
    name: "成功徽章 - 文字/背景",
    foreground: "#2E7D32",
    background: "#E8F5E9",
    size: "small",
    level: "AA",
    component: "Badge (Success)"
  },
  {
    name: "警告徽章 - 文字/背景",
    foreground: "#E65100",
    background: "#FFF3E0",
    size: "small",
    level: "AA",
    component: "Badge (Warning)"
  },
  {
    name: "信息徽章 - 文字/背景",
    foreground: "#1565C0",
    background: "#E3F2FD",
    size: "small",
    level: "AA",
    component: "Badge (Info)"
  },
  {
    name: "待处理徽章 - 文字/背景",
    foreground: "#F57F17",
    background: "#FFF9C4",
    size: "small",
    level: "AA",
    component: "Badge (Pending)"
  },
  // 页面头部
  {
    name: "页面头部 - 标题/背景",
    foreground: "#FFFFFF",
    background: "#66BB6A",
    size: "large",
    level: "AA",
    component: "Page Header"
  },
  // 导航栏
  {
    name: "导航栏选中 - 文字/背景",
    foreground: "#7CB342",
    background: "#FFFFFF",
    size: "small",
    level: "AA",
    component: "TabBar (Active)"
  },
  {
    name: "导航栏未选中 - 文字/背景",
    foreground: "#757575",
    background: "#FFFFFF",
    size: "small",
    level: "AA",
    component: "TabBar (Inactive)"
  },
  // 链接和交互元素
  {
    name: "链接文字 - 白色背景",
    foreground: "#7CB342",
    background: "#FFFFFF",
    size: "normal",
    level: "AA",
    component: "Link"
  }
];
const touchTargetTests = [
  {
    name: "主要按钮",
    component: "Button (Primary)",
    minHeight: 88,
    // rpx
    minWidth: 88,
    // rpx
    actualHeight: 88,
    actualWidth: 200,
    description: "主要操作按钮"
  },
  {
    name: "次要按钮",
    component: "Button (Secondary)",
    minHeight: 88,
    minWidth: 88,
    actualHeight: 88,
    actualWidth: 200,
    description: "次要操作按钮"
  },
  {
    name: "导航栏图标",
    component: "TabBar Item",
    minHeight: 88,
    minWidth: 88,
    actualHeight: 120,
    actualWidth: 150,
    description: "底部导航栏项"
  },
  {
    name: "功能图标",
    component: "Icon Grid Item",
    minHeight: 88,
    minWidth: 88,
    actualHeight: 120,
    actualWidth: 120,
    description: "首页功能图标"
  },
  {
    name: "列表项",
    component: "List Item",
    minHeight: 88,
    minWidth: 88,
    actualHeight: 160,
    actualWidth: 750,
    description: "列表卡片项"
  },
  {
    name: "卡片",
    component: "Card",
    minHeight: 88,
    minWidth: 88,
    actualHeight: 200,
    actualWidth: 686,
    description: "信息卡片"
  }
];
const textReadabilityTests = [
  {
    name: "页面主标题",
    fontSize: 48,
    // rpx
    minFontSize: 32,
    lineHeight: 1.2,
    minLineHeight: 1.2,
    fontWeight: 700,
    component: "H1",
    passes: true
  },
  {
    name: "区块标题",
    fontSize: 40,
    minFontSize: 28,
    lineHeight: 1.2,
    minLineHeight: 1.2,
    fontWeight: 700,
    component: "H2",
    passes: true
  },
  {
    name: "卡片标题",
    fontSize: 36,
    minFontSize: 28,
    lineHeight: 1.2,
    minLineHeight: 1.2,
    fontWeight: 700,
    component: "H3",
    passes: true
  },
  {
    name: "正文",
    fontSize: 28,
    minFontSize: 24,
    lineHeight: 1.5,
    minLineHeight: 1.4,
    fontWeight: 400,
    component: "Body Text",
    passes: true
  },
  {
    name: "辅助文字",
    fontSize: 24,
    minFontSize: 20,
    lineHeight: 1.5,
    minLineHeight: 1.4,
    fontWeight: 400,
    component: "Small Text",
    passes: true
  },
  {
    name: "提示文字",
    fontSize: 20,
    minFontSize: 20,
    lineHeight: 1.5,
    minLineHeight: 1.4,
    fontWeight: 400,
    component: "Mini Text",
    passes: true
  }
];
function runAccessibilityTests() {
  const contrastResults = colorContrastTests.map((test) => {
    const ratio = calculateContrastRatio(test.foreground, test.background);
    const compliance = checkWCAGCompliance(ratio, test.level, test.size);
    return {
      ...test,
      ...compliance
    };
  });
  const touchTargetResults = touchTargetTests.map((test) => {
    const heightPasses = test.actualHeight >= test.minHeight;
    const widthPasses = test.actualWidth >= test.minWidth;
    const passes = heightPasses && widthPasses;
    return {
      ...test,
      heightPasses,
      widthPasses,
      passes
    };
  });
  const readabilityResults = textReadabilityTests.map((test) => {
    const fontSizePasses = test.fontSize >= test.minFontSize;
    const lineHeightPasses = test.lineHeight >= test.minLineHeight;
    const passes = fontSizePasses && lineHeightPasses;
    return {
      ...test,
      fontSizePasses,
      lineHeightPasses,
      passes
    };
  });
  const contrastPassCount = contrastResults.filter((r) => r.passes).length;
  const touchTargetPassCount = touchTargetResults.filter((r) => r.passes).length;
  const readabilityPassCount = readabilityResults.filter((r) => r.passes).length;
  const totalTests = contrastResults.length + touchTargetResults.length + readabilityResults.length;
  const totalPassed = contrastPassCount + touchTargetPassCount + readabilityPassCount;
  return {
    summary: {
      total: totalTests,
      passed: totalPassed,
      failed: totalTests - totalPassed,
      passRate: (totalPassed / totalTests * 100).toFixed(1)
    },
    colorContrast: {
      total: contrastResults.length,
      passed: contrastPassCount,
      failed: contrastResults.length - contrastPassCount,
      results: contrastResults
    },
    touchTargets: {
      total: touchTargetResults.length,
      passed: touchTargetPassCount,
      failed: touchTargetResults.length - touchTargetPassCount,
      results: touchTargetResults
    },
    textReadability: {
      total: readabilityResults.length,
      passed: readabilityPassCount,
      failed: readabilityResults.length - readabilityPassCount,
      results: readabilityResults
    }
  };
}
function generateAccessibilityReport(results) {
  let report = "# 可访问性测试报告\n\n";
  report += `## 测试概览

`;
  report += `- 总测试数: ${results.summary.total}
`;
  report += `- 通过: ${results.summary.passed}
`;
  report += `- 失败: ${results.summary.failed}
`;
  report += `- 通过率: ${results.summary.passRate}%

`;
  report += `## 1. 颜色对比度测试 (WCAG ${results.colorContrast.passed}/${results.colorContrast.total})

`;
  results.colorContrast.results.forEach((test) => {
    const status = test.passes ? "✅ 通过" : "❌ 失败";
    report += `### ${status} ${test.name}
`;
    report += `- 组件: ${test.component}
`;
    report += `- 前景色: ${test.foreground}
`;
    report += `- 背景色: ${test.background}
`;
    report += `- 对比度: ${test.ratio}:1 (要求: ${test.required}:1)
`;
    report += `- 标准: WCAG ${test.level} ${test.size === "large" ? "大文字" : "普通文字"}

`;
  });
  report += `## 2. 可点击区域测试 (${results.touchTargets.passed}/${results.touchTargets.total})

`;
  results.touchTargets.results.forEach((test) => {
    const status = test.passes ? "✅ 通过" : "❌ 失败";
    report += `### ${status} ${test.name}
`;
    report += `- 组件: ${test.component}
`;
    report += `- 描述: ${test.description}
`;
    report += `- 实际尺寸: ${test.actualWidth}rpx × ${test.actualHeight}rpx
`;
    report += `- 最小要求: ${test.minWidth}rpx × ${test.minHeight}rpx
`;
    report += `- 高度: ${test.heightPasses ? "✓" : "✗"} | 宽度: ${test.widthPasses ? "✓" : "✗"}

`;
  });
  report += `## 3. 文字可读性测试 (${results.textReadability.passed}/${results.textReadability.total})

`;
  results.textReadability.results.forEach((test) => {
    const status = test.passes ? "✅ 通过" : "❌ 失败";
    report += `### ${status} ${test.name}
`;
    report += `- 组件: ${test.component}
`;
    report += `- 字体大小: ${test.fontSize}rpx (最小: ${test.minFontSize}rpx) ${test.fontSizePasses ? "✓" : "✗"}
`;
    report += `- 行高: ${test.lineHeight} (最小: ${test.minLineHeight}) ${test.lineHeightPasses ? "✓" : "✗"}
`;
    report += `- 字重: ${test.fontWeight}

`;
  });
  return report;
}
exports.generateAccessibilityReport = generateAccessibilityReport;
exports.runAccessibilityTests = runAccessibilityTests;
