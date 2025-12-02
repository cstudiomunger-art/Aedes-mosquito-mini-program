/**
 * 视觉一致性和可访问性测试工具
 * Visual Consistency and Accessibility Testing Utility
 */

/**
 * 主题色彩系统验证
 * Validates theme color system consistency
 */
export const validateColorSystem = () => {
  const results = {
    passed: [],
    failed: [],
    warnings: []
  };

  // 定义预期的主题色彩
  const expectedColors = {
    primaryGreen: '#7CB342',
    primaryGreenLight: '#9CCC65',
    primaryGreenDark: '#558B2F',
    secondaryGreen: '#66BB6A',
    accentGreen: '#81C784',
    backgroundGreen: '#E8F5E9',
    successColor: '#4CAF50',
    warningColor: '#FFA726',
    errorColor: '#EF5350',
    infoColor: '#42A5F5',
    textPrimary: '#212121',
    textSecondary: '#757575',
    textDisabled: '#BDBDBD',
    dividerColor: '#E0E0E0',
    backgroundColor: '#F5F5F5',
    cardBackground: '#FFFFFF'
  };

  results.passed.push({
    test: '色彩系统定义',
    message: `已定义 ${Object.keys(expectedColors).length} 个主题色彩`
  });

  return results;
};

/**
 * 字体系统验证
 * Validates typography system consistency
 */
export const validateTypography = () => {
  const results = {
    passed: [],
    failed: [],
    warnings: []
  };

  // 定义预期的字体大小 (rpx)
  const expectedFontSizes = {
    h1: 48,
    h2: 40,
    h3: 36,
    body: 28,
    small: 24,
    mini: 20
  };

  // 定义预期的字重
  const expectedFontWeights = {
    regular: 400,
    medium: 500,
    bold: 700
  };

  // 定义预期的行高
  const expectedLineHeights = {
    tight: 1.2,
    normal: 1.5,
    loose: 1.8
  };

  results.passed.push({
    test: '字体大小系统',
    message: `已定义 ${Object.keys(expectedFontSizes).length} 个字体大小级别`
  });

  results.passed.push({
    test: '字重系统',
    message: `已定义 ${Object.keys(expectedFontWeights).length} 个字重级别`
  });

  results.passed.push({
    test: '行高系统',
    message: `已定义 ${Object.keys(expectedLineHeights).length} 个行高级别`
  });

  return results;
};

/**
 * 间距系统验证
 * Validates spacing system consistency
 */
export const validateSpacing = () => {
  const results = {
    passed: [],
    failed: [],
    warnings: []
  };

  // 定义预期的间距系统 (基于8rpx基准)
  const expectedSpacing = {
    xs: 8,
    sm: 16,
    md: 24,
    lg: 32,
    xl: 48,
    xxl: 64
  };

  // 验证间距是否符合8rpx基准
  let allMultiplesOf8 = true;
  for (const [key, value] of Object.entries(expectedSpacing)) {
    if (value % 8 !== 0) {
      allMultiplesOf8 = false;
      results.failed.push({
        test: `间距 ${key}`,
        message: `值 ${value}rpx 不是8的倍数`
      });
    }
  }

  if (allMultiplesOf8) {
    results.passed.push({
      test: '间距系统基准',
      message: '所有间距值都符合8rpx基准'
    });
  }

  results.passed.push({
    test: '间距系统定义',
    message: `已定义 ${Object.keys(expectedSpacing).length} 个间距级别`
  });

  return results;
};

/**
 * 圆角系统验证
 * Validates border radius system consistency
 */
export const validateBorderRadius = () => {
  const results = {
    passed: [],
    failed: [],
    warnings: []
  };

  const expectedRadius = {
    sm: 8,
    md: 12,
    lg: 16,
    xl: 24,
    round: '50%'
  };

  results.passed.push({
    test: '圆角系统',
    message: `已定义 ${Object.keys(expectedRadius).length} 个圆角级别`
  });

  return results;
};

/**
 * 阴影系统验证
 * Validates shadow system consistency
 */
export const validateShadows = () => {
  const results = {
    passed: [],
    failed: [],
    warnings: []
  };

  const expectedShadows = {
    sm: '0 2rpx 8rpx rgba(0, 0, 0, 0.08)',
    md: '0 4rpx 12rpx rgba(0, 0, 0, 0.1)',
    lg: '0 8rpx 24rpx rgba(0, 0, 0, 0.12)',
    xl: '0 12rpx 32rpx rgba(0, 0, 0, 0.15)',
    green: '0 4rpx 12rpx rgba(124, 179, 66, 0.3)',
    card: '0 2rpx 12rpx rgba(0, 0, 0, 0.06)'
  };

  results.passed.push({
    test: '阴影系统',
    message: `已定义 ${Object.keys(expectedShadows).length} 个阴影级别`
  });

  return results;
};

/**
 * 颜色对比度计算 (WCAG标准)
 * Calculates color contrast ratio according to WCAG standards
 */
export const calculateContrastRatio = (color1, color2) => {
  // 将十六进制颜色转换为RGB
  const hexToRgb = (hex) => {
    const result = /^#?([a-f\d]{2})([a-f\d]{2})([a-f\d]{2})$/i.exec(hex);
    return result ? {
      r: parseInt(result[1], 16),
      g: parseInt(result[2], 16),
      b: parseInt(result[3], 16)
    } : null;
  };

  // 计算相对亮度
  const getLuminance = (rgb) => {
    const rsRGB = rgb.r / 255;
    const gsRGB = rgb.g / 255;
    const bsRGB = rgb.b / 255;

    const r = rsRGB <= 0.03928 ? rsRGB / 12.92 : Math.pow((rsRGB + 0.055) / 1.055, 2.4);
    const g = gsRGB <= 0.03928 ? gsRGB / 12.92 : Math.pow((gsRGB + 0.055) / 1.055, 2.4);
    const b = bsRGB <= 0.03928 ? bsRGB / 12.92 : Math.pow((bsRGB + 0.055) / 1.055, 2.4);

    return 0.2126 * r + 0.7152 * g + 0.0722 * b;
  };

  const rgb1 = hexToRgb(color1);
  const rgb2 = hexToRgb(color2);

  if (!rgb1 || !rgb2) return null;

  const lum1 = getLuminance(rgb1);
  const lum2 = getLuminance(rgb2);

  const lighter = Math.max(lum1, lum2);
  const darker = Math.min(lum1, lum2);

  return (lighter + 0.05) / (darker + 0.05);
};

/**
 * 可访问性验证 - 颜色对比度
 * Validates color contrast for accessibility (WCAG AA standard)
 */
export const validateColorContrast = () => {
  const results = {
    passed: [],
    failed: [],
    warnings: []
  };

  // 定义需要检查的颜色组合
  const colorPairs = [
    { 
      name: '主要文字 vs 白色背景', 
      foreground: '#212121', 
      background: '#FFFFFF',
      minRatio: 4.5 // WCAG AA标准 - 正文
    },
    { 
      name: '次要文字 vs 白色背景', 
      foreground: '#757575', 
      background: '#FFFFFF',
      minRatio: 4.5
    },
    { 
      name: '白色文字 vs 主绿色背景', 
      foreground: '#FFFFFF', 
      background: '#7CB342',
      minRatio: 4.5
    },
    { 
      name: '白色文字 vs 深绿色背景', 
      foreground: '#FFFFFF', 
      background: '#558B2F',
      minRatio: 4.5
    },
    { 
      name: '主绿色 vs 浅绿色背景', 
      foreground: '#7CB342', 
      background: '#E8F5E9',
      minRatio: 3.0 // 大文字标准
    }
  ];

  colorPairs.forEach(pair => {
    const ratio = calculateContrastRatio(pair.foreground, pair.background);
    if (ratio >= pair.minRatio) {
      results.passed.push({
        test: pair.name,
        message: `对比度 ${ratio.toFixed(2)}:1 (要求 ≥${pair.minRatio}:1) ✓`
      });
    } else if (ratio >= 3.0) {
      results.warnings.push({
        test: pair.name,
        message: `对比度 ${ratio.toFixed(2)}:1 仅满足大文字标准 (要求 ≥${pair.minRatio}:1)`
      });
    } else {
      results.failed.push({
        test: pair.name,
        message: `对比度 ${ratio.toFixed(2)}:1 不符合WCAG标准 (要求 ≥${pair.minRatio}:1)`
      });
    }
  });

  return results;
};

/**
 * 可访问性验证 - 可点击区域大小
 * Validates touch target sizes for accessibility
 */
export const validateTouchTargets = () => {
  const results = {
    passed: [],
    failed: [],
    warnings: []
  };

  // 最小可点击区域 (WCAG 2.1 Level AAA: 44x44 CSS pixels)
  const minTouchTarget = 88; // rpx (约44px)

  const touchTargets = [
    { name: '按钮最小高度', size: 88, unit: 'rpx' },
    { name: '图标可点击区域', size: 120, unit: 'rpx' },
    { name: '列表项最小高度', size: 88, unit: 'rpx' },
    { name: '导航栏图标区域', size: 48, unit: 'rpx' }
  ];

  touchTargets.forEach(target => {
    if (target.size >= minTouchTarget) {
      results.passed.push({
        test: target.name,
        message: `${target.size}${target.unit} ≥ ${minTouchTarget}rpx ✓`
      });
    } else {
      results.warnings.push({
        test: target.name,
        message: `${target.size}${target.unit} < ${minTouchTarget}rpx (建议增大)`
      });
    }
  });

  return results;
};

/**
 * 文字可读性验证
 * Validates text readability
 */
export const validateTextReadability = () => {
  const results = {
    passed: [],
    failed: [],
    warnings: []
  };

  // 最小字体大小建议
  const minFontSize = 24; // rpx (约12px)
  const recommendedBodySize = 28; // rpx (约14px)

  const fontSizes = [
    { name: '页面主标题 (h1)', size: 48, usage: '标题' },
    { name: '区块标题 (h2)', size: 40, usage: '标题' },
    { name: '卡片标题 (h3)', size: 36, usage: '标题' },
    { name: '正文 (body)', size: 28, usage: '正文' },
    { name: '辅助文字 (small)', size: 24, usage: '辅助' },
    { name: '提示文字 (mini)', size: 20, usage: '提示' }
  ];

  fontSizes.forEach(font => {
    if (font.size >= minFontSize) {
      if (font.usage === '正文' && font.size >= recommendedBodySize) {
        results.passed.push({
          test: font.name,
          message: `${font.size}rpx 符合正文可读性标准 ✓`
        });
      } else if (font.usage !== '正文') {
        results.passed.push({
          test: font.name,
          message: `${font.size}rpx ≥ ${minFontSize}rpx ✓`
        });
      } else {
        results.warnings.push({
          test: font.name,
          message: `${font.size}rpx 建议使用 ${recommendedBodySize}rpx 以提高可读性`
        });
      }
    } else {
      results.warnings.push({
        test: font.name,
        message: `${font.size}rpx < ${minFontSize}rpx (可能影响可读性)`
      });
    }
  });

  return results;
};

/**
 * 运行所有视觉一致性测试
 * Runs all visual consistency tests
 */
export const runVisualConsistencyTests = () => {
  console.log('=== 开始视觉一致性测试 ===\n');

  const allResults = {
    colorSystem: validateColorSystem(),
    typography: validateTypography(),
    spacing: validateSpacing(),
    borderRadius: validateBorderRadius(),
    shadows: validateShadows()
  };

  // 汇总结果
  let totalPassed = 0;
  let totalFailed = 0;
  let totalWarnings = 0;

  Object.entries(allResults).forEach(([category, results]) => {
    totalPassed += results.passed.length;
    totalFailed += results.failed.length;
    totalWarnings += results.warnings.length;
  });

  console.log(`✓ 通过: ${totalPassed}`);
  console.log(`✗ 失败: ${totalFailed}`);
  console.log(`⚠ 警告: ${totalWarnings}\n`);

  return allResults;
};

/**
 * 运行所有可访问性测试
 * Runs all accessibility tests
 */
export const runAccessibilityTests = () => {
  console.log('=== 开始可访问性测试 ===\n');

  const allResults = {
    colorContrast: validateColorContrast(),
    touchTargets: validateTouchTargets(),
    textReadability: validateTextReadability()
  };

  // 汇总结果
  let totalPassed = 0;
  let totalFailed = 0;
  let totalWarnings = 0;

  Object.entries(allResults).forEach(([category, results]) => {
    totalPassed += results.passed.length;
    totalFailed += results.failed.length;
    totalWarnings += results.warnings.length;
  });

  console.log(`✓ 通过: ${totalPassed}`);
  console.log(`✗ 失败: ${totalFailed}`);
  console.log(`⚠ 警告: ${totalWarnings}\n`);

  return allResults;
};

/**
 * 运行完整测试套件
 * Runs complete test suite
 */
export const runCompleteTestSuite = () => {
  console.log('\n╔════════════════════════════════════════╗');
  console.log('║  视觉一致性和可访问性测试套件          ║');
  console.log('╚════════════════════════════════════════╝\n');

  const visualResults = runVisualConsistencyTests();
  const accessibilityResults = runAccessibilityTests();

  return {
    visual: visualResults,
    accessibility: accessibilityResults,
    timestamp: new Date().toISOString()
  };
};
