/**
 * 可访问性测试工具
 * Accessibility Testing Utility
 * 
 * 用于验证应用的可访问性合规性
 * - WCAG 2.1 颜色对比度标准
 * - 最小可点击区域大小
 * - 文字可读性
 */

/**
 * 将十六进制颜色转换为RGB
 * @param {string} hex - 十六进制颜色值
 * @returns {object} RGB对象 {r, g, b}
 */
function hexToRgb(hex) {
  // 移除 # 符号
  hex = hex.replace('#', '');
  
  // 处理简写形式 (#RGB)
  if (hex.length === 3) {
    hex = hex.split('').map(char => char + char).join('');
  }
  
  const r = parseInt(hex.substring(0, 2), 16);
  const g = parseInt(hex.substring(2, 4), 16);
  const b = parseInt(hex.substring(4, 6), 16);
  
  return { r, g, b };
}

/**
 * 计算相对亮度
 * @param {object} rgb - RGB对象 {r, g, b}
 * @returns {number} 相对亮度值
 */
function getRelativeLuminance(rgb) {
  const { r, g, b } = rgb;
  
  // 将RGB值转换为0-1范围
  const rsRGB = r / 255;
  const gsRGB = g / 255;
  const bsRGB = b / 255;
  
  // 应用gamma校正
  const rLinear = rsRGB <= 0.03928 ? rsRGB / 12.92 : Math.pow((rsRGB + 0.055) / 1.055, 2.4);
  const gLinear = gsRGB <= 0.03928 ? gsRGB / 12.92 : Math.pow((gsRGB + 0.055) / 1.055, 2.4);
  const bLinear = bsRGB <= 0.03928 ? bsRGB / 12.92 : Math.pow((bsRGB + 0.055) / 1.055, 2.4);
  
  // 计算相对亮度
  return 0.2126 * rLinear + 0.7152 * gLinear + 0.0722 * bLinear;
}

/**
 * 计算颜色对比度
 * @param {string} color1 - 前景色（十六进制）
 * @param {string} color2 - 背景色（十六进制）
 * @returns {number} 对比度值
 */
export function calculateContrastRatio(color1, color2) {
  const rgb1 = hexToRgb(color1);
  const rgb2 = hexToRgb(color2);
  
  const l1 = getRelativeLuminance(rgb1);
  const l2 = getRelativeLuminance(rgb2);
  
  // 确保较亮的颜色在分子位置
  const lighter = Math.max(l1, l2);
  const darker = Math.min(l1, l2);
  
  return (lighter + 0.05) / (darker + 0.05);
}

/**
 * 检查对比度是否符合WCAG标准
 * @param {number} ratio - 对比度值
 * @param {string} level - WCAG等级 ('AA' 或 'AAA')
 * @param {string} size - 文字大小 ('normal' 或 'large')
 * @returns {object} 检查结果
 */
export function checkWCAGCompliance(ratio, level = 'AA', size = 'normal') {
  const requirements = {
    AA: {
      normal: 4.5,  // 普通文字需要4.5:1
      large: 3.0    // 大文字需要3:1
    },
    AAA: {
      normal: 7.0,  // 普通文字需要7:1
      large: 4.5    // 大文字需要4.5:1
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

/**
 * 主题色彩对比度测试配置
 */
export const colorContrastTests = [
  // 主要按钮
  {
    name: '主要按钮 - 文字/背景',
    foreground: '#FFFFFF',
    background: '#7CB342',
    size: 'normal',
    level: 'AA',
    component: 'Button (Primary)'
  },
  {
    name: '次要按钮 - 文字/背景',
    foreground: '#7CB342',
    background: '#FFFFFF',
    size: 'normal',
    level: 'AA',
    component: 'Button (Secondary)'
  },
  
  // 文字颜色
  {
    name: '主要文字 - 白色背景',
    foreground: '#212121',
    background: '#FFFFFF',
    size: 'normal',
    level: 'AA',
    component: 'Text (Primary)'
  },
  {
    name: '次要文字 - 白色背景',
    foreground: '#757575',
    background: '#FFFFFF',
    size: 'normal',
    level: 'AA',
    component: 'Text (Secondary)'
  },
  {
    name: '主要文字 - 浅色背景',
    foreground: '#212121',
    background: '#F5F5F5',
    size: 'normal',
    level: 'AA',
    component: 'Text on Background'
  },
  
  // 状态徽章
  {
    name: '成功徽章 - 文字/背景',
    foreground: '#2E7D32',
    background: '#E8F5E9',
    size: 'small',
    level: 'AA',
    component: 'Badge (Success)'
  },
  {
    name: '警告徽章 - 文字/背景',
    foreground: '#E65100',
    background: '#FFF3E0',
    size: 'small',
    level: 'AA',
    component: 'Badge (Warning)'
  },
  {
    name: '信息徽章 - 文字/背景',
    foreground: '#1565C0',
    background: '#E3F2FD',
    size: 'small',
    level: 'AA',
    component: 'Badge (Info)'
  },
  {
    name: '待处理徽章 - 文字/背景',
    foreground: '#F57F17',
    background: '#FFF9C4',
    size: 'small',
    level: 'AA',
    component: 'Badge (Pending)'
  },
  
  // 页面头部
  {
    name: '页面头部 - 标题/背景',
    foreground: '#FFFFFF',
    background: '#66BB6A',
    size: 'large',
    level: 'AA',
    component: 'Page Header'
  },
  
  // 导航栏
  {
    name: '导航栏选中 - 文字/背景',
    foreground: '#7CB342',
    background: '#FFFFFF',
    size: 'small',
    level: 'AA',
    component: 'TabBar (Active)'
  },
  {
    name: '导航栏未选中 - 文字/背景',
    foreground: '#757575',
    background: '#FFFFFF',
    size: 'small',
    level: 'AA',
    component: 'TabBar (Inactive)'
  },
  
  // 链接和交互元素
  {
    name: '链接文字 - 白色背景',
    foreground: '#7CB342',
    background: '#FFFFFF',
    size: 'normal',
    level: 'AA',
    component: 'Link'
  }
];

/**
 * 可点击区域大小测试配置
 */
export const touchTargetTests = [
  {
    name: '主要按钮',
    component: 'Button (Primary)',
    minHeight: 88,  // rpx
    minWidth: 88,   // rpx
    actualHeight: 88,
    actualWidth: 200,
    description: '主要操作按钮'
  },
  {
    name: '次要按钮',
    component: 'Button (Secondary)',
    minHeight: 88,
    minWidth: 88,
    actualHeight: 88,
    actualWidth: 200,
    description: '次要操作按钮'
  },
  {
    name: '导航栏图标',
    component: 'TabBar Item',
    minHeight: 88,
    minWidth: 88,
    actualHeight: 120,
    actualWidth: 150,
    description: '底部导航栏项'
  },
  {
    name: '功能图标',
    component: 'Icon Grid Item',
    minHeight: 88,
    minWidth: 88,
    actualHeight: 120,
    actualWidth: 120,
    description: '首页功能图标'
  },
  {
    name: '列表项',
    component: 'List Item',
    minHeight: 88,
    minWidth: 88,
    actualHeight: 160,
    actualWidth: 750,
    description: '列表卡片项'
  },
  {
    name: '卡片',
    component: 'Card',
    minHeight: 88,
    minWidth: 88,
    actualHeight: 200,
    actualWidth: 686,
    description: '信息卡片'
  }
];

/**
 * 文字可读性测试配置
 */
export const textReadabilityTests = [
  {
    name: '页面主标题',
    fontSize: 48,  // rpx
    minFontSize: 32,
    lineHeight: 1.2,
    minLineHeight: 1.2,
    fontWeight: 700,
    component: 'H1',
    passes: true
  },
  {
    name: '区块标题',
    fontSize: 40,
    minFontSize: 28,
    lineHeight: 1.2,
    minLineHeight: 1.2,
    fontWeight: 700,
    component: 'H2',
    passes: true
  },
  {
    name: '卡片标题',
    fontSize: 36,
    minFontSize: 28,
    lineHeight: 1.2,
    minLineHeight: 1.2,
    fontWeight: 700,
    component: 'H3',
    passes: true
  },
  {
    name: '正文',
    fontSize: 28,
    minFontSize: 24,
    lineHeight: 1.5,
    minLineHeight: 1.4,
    fontWeight: 400,
    component: 'Body Text',
    passes: true
  },
  {
    name: '辅助文字',
    fontSize: 24,
    minFontSize: 20,
    lineHeight: 1.5,
    minLineHeight: 1.4,
    fontWeight: 400,
    component: 'Small Text',
    passes: true
  },
  {
    name: '提示文字',
    fontSize: 20,
    minFontSize: 20,
    lineHeight: 1.5,
    minLineHeight: 1.4,
    fontWeight: 400,
    component: 'Mini Text',
    passes: true
  }
];

/**
 * 运行所有可访问性测试
 * @returns {object} 测试结果汇总
 */
export function runAccessibilityTests() {
  // 1. 颜色对比度测试
  const contrastResults = colorContrastTests.map(test => {
    const ratio = calculateContrastRatio(test.foreground, test.background);
    const compliance = checkWCAGCompliance(ratio, test.level, test.size);
    
    return {
      ...test,
      ...compliance
    };
  });
  
  // 2. 可点击区域测试
  const touchTargetResults = touchTargetTests.map(test => {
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
  
  // 3. 文字可读性测试
  const readabilityResults = textReadabilityTests.map(test => {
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
  
  // 计算通过率
  const contrastPassCount = contrastResults.filter(r => r.passes).length;
  const touchTargetPassCount = touchTargetResults.filter(r => r.passes).length;
  const readabilityPassCount = readabilityResults.filter(r => r.passes).length;
  
  const totalTests = contrastResults.length + touchTargetResults.length + readabilityResults.length;
  const totalPassed = contrastPassCount + touchTargetPassCount + readabilityPassCount;
  
  return {
    summary: {
      total: totalTests,
      passed: totalPassed,
      failed: totalTests - totalPassed,
      passRate: ((totalPassed / totalTests) * 100).toFixed(1)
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

/**
 * 生成可访问性测试报告
 * @param {object} results - 测试结果
 * @returns {string} 格式化的报告文本
 */
export function generateAccessibilityReport(results) {
  let report = '# 可访问性测试报告\n\n';
  report += `## 测试概览\n\n`;
  report += `- 总测试数: ${results.summary.total}\n`;
  report += `- 通过: ${results.summary.passed}\n`;
  report += `- 失败: ${results.summary.failed}\n`;
  report += `- 通过率: ${results.summary.passRate}%\n\n`;
  
  // 颜色对比度
  report += `## 1. 颜色对比度测试 (WCAG ${results.colorContrast.passed}/${results.colorContrast.total})\n\n`;
  results.colorContrast.results.forEach(test => {
    const status = test.passes ? '✅ 通过' : '❌ 失败';
    report += `### ${status} ${test.name}\n`;
    report += `- 组件: ${test.component}\n`;
    report += `- 前景色: ${test.foreground}\n`;
    report += `- 背景色: ${test.background}\n`;
    report += `- 对比度: ${test.ratio}:1 (要求: ${test.required}:1)\n`;
    report += `- 标准: WCAG ${test.level} ${test.size === 'large' ? '大文字' : '普通文字'}\n\n`;
  });
  
  // 可点击区域
  report += `## 2. 可点击区域测试 (${results.touchTargets.passed}/${results.touchTargets.total})\n\n`;
  results.touchTargets.results.forEach(test => {
    const status = test.passes ? '✅ 通过' : '❌ 失败';
    report += `### ${status} ${test.name}\n`;
    report += `- 组件: ${test.component}\n`;
    report += `- 描述: ${test.description}\n`;
    report += `- 实际尺寸: ${test.actualWidth}rpx × ${test.actualHeight}rpx\n`;
    report += `- 最小要求: ${test.minWidth}rpx × ${test.minHeight}rpx\n`;
    report += `- 高度: ${test.heightPasses ? '✓' : '✗'} | 宽度: ${test.widthPasses ? '✓' : '✗'}\n\n`;
  });
  
  // 文字可读性
  report += `## 3. 文字可读性测试 (${results.textReadability.passed}/${results.textReadability.total})\n\n`;
  results.textReadability.results.forEach(test => {
    const status = test.passes ? '✅ 通过' : '❌ 失败';
    report += `### ${status} ${test.name}\n`;
    report += `- 组件: ${test.component}\n`;
    report += `- 字体大小: ${test.fontSize}rpx (最小: ${test.minFontSize}rpx) ${test.fontSizePasses ? '✓' : '✗'}\n`;
    report += `- 行高: ${test.lineHeight} (最小: ${test.minLineHeight}) ${test.lineHeightPasses ? '✓' : '✗'}\n`;
    report += `- 字重: ${test.fontWeight}\n\n`;
  });
  
  return report;
}

export default {
  calculateContrastRatio,
  checkWCAGCompliance,
  runAccessibilityTests,
  generateAccessibilityReport,
  colorContrastTests,
  touchTargetTests,
  textReadabilityTests
};
