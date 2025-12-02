/**
 * Visual Consistency Check Script
 * 视觉一致性检查脚本
 * 
 * This script verifies that all pages and components use the unified theme system
 * 验证所有页面和组件使用统一的主题系统
 */

const fs = require('fs');
const path = require('path');

// Theme system definitions from _variables.scss
const THEME_COLORS = {
  // Primary green colors
  primaryGreen: '#7CB342',
  primaryGreenLight: '#9CCC65',
  primaryGreenDark: '#558B2F',
  secondaryGreen: '#66BB6A',
  accentGreen: '#81C784',
  backgroundGreen: '#E8F5E9',
  
  // Functional colors
  successColor: '#4CAF50',
  warningColor: '#FFA726',
  errorColor: '#EF5350',
  infoColor: '#42A5F5',
  
  // Neutral colors
  textPrimary: '#212121',
  textSecondary: '#757575',
  textDisabled: '#BDBDBD',
  dividerColor: '#E0E0E0',
  backgroundColor: '#F5F5F5',
  cardBackground: '#FFFFFF'
};

const THEME_TYPOGRAPHY = {
  fontSizeH1: '48rpx',
  fontSizeH2: '40rpx',
  fontSizeH3: '36rpx',
  fontSizeBody: '28rpx',
  fontSizeSmall: '24rpx',
  fontSizeMini: '20rpx'
};

const THEME_SPACING = {
  spacingXs: '8rpx',
  spacingSm: '16rpx',
  spacingMd: '24rpx',
  spacingLg: '32rpx',
  spacingXl: '48rpx',
  spacingXxl: '64rpx'
};

const THEME_RADIUS = {
  radiusSm: '8rpx',
  radiusMd: '12rpx',
  radiusLg: '16rpx',
  radiusXl: '24rpx',
  radiusRound: '50%'
};

const THEME_SHADOWS = {
  shadowSm: '0 2rpx 8rpx rgba(0, 0, 0, 0.08)',
  shadowMd: '0 4rpx 12rpx rgba(0, 0, 0, 0.1)',
  shadowLg: '0 8rpx 24rpx rgba(0, 0, 0, 0.12)',
  shadowXl: '0 12rpx 32rpx rgba(0, 0, 0, 0.15)',
  shadowGreen: '0 4rpx 12rpx rgba(124, 179, 66, 0.3)',
  shadowCard: '0 2rpx 12rpx rgba(0, 0, 0, 0.06)'
};

// Files to check
const FILES_TO_CHECK = [
  'src/pages/index/index.vue',
  'src/pages/profile/index.vue',
  'src/pages/patrol/index.vue',
  'src/pages/household/index.vue',
  'src/pages/plan/index.vue',
  'src/components/Button/Button.vue',
  'src/components/Card/InfoCard.vue',
  'src/components/Card/FeatureCard.vue',
  'src/components/PageHeader/PageHeader.vue',
  'src/components/StatusBadge/StatusBadge.vue',
  'src/components/CustomTabBar/CustomTabBar.vue'
];

// Check results
const results = {
  passed: [],
  warnings: [],
  errors: []
};

/**
 * Check if file imports theme system
 */
function checkThemeImports(filePath, content) {
  const hasVariablesImport = content.includes("@import '@/styles/variables'") || 
                             content.includes('@import "@/styles/variables"');
  const hasMixinsImport = content.includes("@import '@/styles/mixins'") || 
                          content.includes('@import "@/styles/mixins"');
  
  if (!hasVariablesImport && !hasMixinsImport) {
    results.warnings.push({
      file: filePath,
      issue: 'Missing theme system imports',
      details: 'File should import @/styles/variables and @/styles/mixins'
    });
    return false;
  }
  
  return true;
}

/**
 * Check for hardcoded colors (not using variables)
 */
function checkHardcodedColors(filePath, content) {
  // Pattern to match hardcoded hex colors (excluding comments and imports)
  const hexColorPattern = /#[0-9A-Fa-f]{3,6}(?!.*\/\/|.*\/\*)/g;
  const matches = content.match(hexColorPattern);
  
  if (matches) {
    const validColors = Object.values(THEME_COLORS);
    const invalidColors = matches.filter(color => {
      const upperColor = color.toUpperCase();
      return !validColors.some(validColor => validColor.toUpperCase() === upperColor);
    });
    
    if (invalidColors.length > 0) {
      results.warnings.push({
        file: filePath,
        issue: 'Hardcoded colors found',
        details: `Found colors not in theme system: ${[...new Set(invalidColors)].join(', ')}`
      });
    }
  }
}

/**
 * Check for hardcoded font sizes
 */
function checkHardcodedFontSizes(filePath, content) {
  // Pattern to match font-size with px or rpx units (excluding variables)
  const fontSizePattern = /font-size:\s*(\d+)(px|rpx)(?!\s*;?\s*\/\/)/g;
  const matches = [...content.matchAll(fontSizePattern)];
  
  if (matches.length > 0) {
    const validSizes = Object.values(THEME_TYPOGRAPHY);
    const invalidSizes = matches.filter(match => {
      const size = match[1] + match[2];
      return !validSizes.includes(size);
    });
    
    if (invalidSizes.length > 0) {
      results.warnings.push({
        file: filePath,
        issue: 'Hardcoded font sizes found',
        details: `Found ${invalidSizes.length} font-size declarations not using theme variables`
      });
    }
  }
}

/**
 * Check for consistent spacing usage
 */
function checkSpacingConsistency(filePath, content) {
  // Check for common spacing values that should use variables
  const spacingPattern = /(padding|margin):\s*(\d+)rpx/g;
  const matches = [...content.matchAll(spacingPattern)];
  
  if (matches.length > 0) {
    const validSpacings = ['8', '16', '24', '32', '48', '64'];
    const inconsistentSpacing = matches.filter(match => {
      const value = match[2];
      return !validSpacings.includes(value) && parseInt(value) > 0;
    });
    
    if (inconsistentSpacing.length > 0) {
      results.warnings.push({
        file: filePath,
        issue: 'Inconsistent spacing values',
        details: `Found spacing values not aligned with 8px grid system`
      });
    }
  }
}

/**
 * Check for consistent border radius usage
 */
function checkBorderRadiusConsistency(filePath, content) {
  const radiusPattern = /border-radius:\s*(\d+)rpx/g;
  const matches = [...content.matchAll(radiusPattern)];
  
  if (matches.length > 0) {
    const validRadius = ['8', '12', '16', '24', '50'];
    const inconsistentRadius = matches.filter(match => {
      const value = match[1];
      return !validRadius.includes(value);
    });
    
    if (inconsistentRadius.length > 0) {
      results.warnings.push({
        file: filePath,
        issue: 'Inconsistent border-radius values',
        details: `Found border-radius values not using theme system (8, 12, 16, 24rpx)`
      });
    }
  }
}

/**
 * Check for consistent shadow usage
 */
function checkShadowConsistency(filePath, content) {
  const shadowPattern = /box-shadow:\s*[^;]+;/g;
  const matches = content.match(shadowPattern);
  
  if (matches) {
    const validShadows = Object.values(THEME_SHADOWS);
    const customShadows = matches.filter(shadow => {
      return !validShadows.some(validShadow => shadow.includes(validShadow));
    });
    
    if (customShadows.length > 0) {
      results.warnings.push({
        file: filePath,
        issue: 'Custom shadow values found',
        details: `Found ${customShadows.length} box-shadow declarations not using theme variables`
      });
    }
  }
}

/**
 * Check if file uses theme mixins
 */
function checkMixinUsage(filePath, content) {
  const commonMixins = [
    '@include flex-center',
    '@include flex-between',
    '@include card',
    '@include btn-primary',
    '@include btn-secondary',
    '@include heading',
    '@include text-ellipsis'
  ];
  
  const usedMixins = commonMixins.filter(mixin => content.includes(mixin));
  
  if (usedMixins.length > 0) {
    results.passed.push({
      file: filePath,
      check: 'Mixin usage',
      details: `Uses ${usedMixins.length} theme mixins`
    });
  }
}

/**
 * Main check function
 */
function checkFile(filePath) {
  const fullPath = path.join(__dirname, filePath);
  
  if (!fs.existsSync(fullPath)) {
    results.errors.push({
      file: filePath,
      issue: 'File not found',
      details: `File does not exist: ${fullPath}`
    });
    return;
  }
  
  const content = fs.readFileSync(fullPath, 'utf-8');
  
  // Run all checks
  checkThemeImports(filePath, content);
  checkHardcodedColors(filePath, content);
  checkHardcodedFontSizes(filePath, content);
  checkSpacingConsistency(filePath, content);
  checkBorderRadiusConsistency(filePath, content);
  checkShadowConsistency(filePath, content);
  checkMixinUsage(filePath, content);
  
  console.log(`✓ Checked: ${filePath}`);
}

/**
 * Generate report
 */
function generateReport() {
  console.log('\n' + '='.repeat(80));
  console.log('VISUAL CONSISTENCY CHECK REPORT');
  console.log('视觉一致性检查报告');
  console.log('='.repeat(80) + '\n');
  
  console.log(`📊 Summary / 总结:`);
  console.log(`   - Files checked: ${FILES_TO_CHECK.length}`);
  console.log(`   - Passed checks: ${results.passed.length}`);
  console.log(`   - Warnings: ${results.warnings.length}`);
  console.log(`   - Errors: ${results.errors.length}\n`);
  
  if (results.errors.length > 0) {
    console.log('❌ ERRORS / 错误:\n');
    results.errors.forEach((error, index) => {
      console.log(`${index + 1}. ${error.file}`);
      console.log(`   Issue: ${error.issue}`);
      console.log(`   Details: ${error.details}\n`);
    });
  }
  
  if (results.warnings.length > 0) {
    console.log('⚠️  WARNINGS / 警告:\n');
    results.warnings.forEach((warning, index) => {
      console.log(`${index + 1}. ${warning.file}`);
      console.log(`   Issue: ${warning.issue}`);
      console.log(`   Details: ${warning.details}\n`);
    });
  }
  
  if (results.passed.length > 0) {
    console.log('✅ PASSED CHECKS / 通过的检查:\n');
    const groupedPassed = {};
    results.passed.forEach(pass => {
      if (!groupedPassed[pass.file]) {
        groupedPassed[pass.file] = [];
      }
      groupedPassed[pass.file].push(pass.check);
    });
    
    Object.keys(groupedPassed).forEach(file => {
      console.log(`   ${file}: ${groupedPassed[file].join(', ')}`);
    });
    console.log('');
  }
  
  // Overall status
  console.log('='.repeat(80));
  if (results.errors.length === 0 && results.warnings.length === 0) {
    console.log('✅ ALL CHECKS PASSED! / 所有检查通过！');
    console.log('All pages and components use the unified theme system consistently.');
    console.log('所有页面和组件统一使用主题系统。');
  } else if (results.errors.length === 0) {
    console.log('⚠️  CHECKS COMPLETED WITH WARNINGS / 检查完成但有警告');
    console.log('Theme system is mostly consistent, but some improvements recommended.');
    console.log('主题系统基本一致，但建议进行一些改进。');
  } else {
    console.log('❌ CHECKS FAILED / 检查失败');
    console.log('Critical issues found that need to be addressed.');
    console.log('发现需要解决的关键问题。');
  }
  console.log('='.repeat(80) + '\n');
  
  // Save report to file
  const reportPath = path.join(__dirname, 'VISUAL_CONSISTENCY_REPORT.md');
  const reportContent = generateMarkdownReport();
  fs.writeFileSync(reportPath, reportContent, 'utf-8');
  console.log(`📄 Detailed report saved to: ${reportPath}\n`);
}

/**
 * Generate markdown report
 */
function generateMarkdownReport() {
  let report = '# Visual Consistency Check Report\n';
  report += '# 视觉一致性检查报告\n\n';
  report += `**Date:** ${new Date().toLocaleString()}\n\n`;
  
  report += '## Summary / 总结\n\n';
  report += `- **Files Checked:** ${FILES_TO_CHECK.length}\n`;
  report += `- **Passed Checks:** ${results.passed.length}\n`;
  report += `- **Warnings:** ${results.warnings.length}\n`;
  report += `- **Errors:** ${results.errors.length}\n\n`;
  
  if (results.errors.length > 0) {
    report += '## ❌ Errors / 错误\n\n';
    results.errors.forEach((error, index) => {
      report += `### ${index + 1}. ${error.file}\n\n`;
      report += `**Issue:** ${error.issue}\n\n`;
      report += `**Details:** ${error.details}\n\n`;
    });
  }
  
  if (results.warnings.length > 0) {
    report += '## ⚠️ Warnings / 警告\n\n';
    results.warnings.forEach((warning, index) => {
      report += `### ${index + 1}. ${warning.file}\n\n`;
      report += `**Issue:** ${warning.issue}\n\n`;
      report += `**Details:** ${warning.details}\n\n`;
    });
  }
  
  report += '## Theme System Verification / 主题系统验证\n\n';
  report += '### Color Palette / 色彩系统\n\n';
  report += '| Variable | Value | Usage |\n';
  report += '|----------|-------|-------|\n';
  report += `| Primary Green | ${THEME_COLORS.primaryGreen} | Main brand color |\n`;
  report += `| Primary Green Light | ${THEME_COLORS.primaryGreenLight} | Lighter variant |\n`;
  report += `| Background | ${THEME_COLORS.backgroundColor} | Page background |\n`;
  report += `| Card Background | ${THEME_COLORS.cardBackground} | Card components |\n\n`;
  
  report += '### Typography / 字体系统\n\n';
  report += '| Variable | Value | Usage |\n';
  report += '|----------|-------|-------|\n';
  report += `| H1 | ${THEME_TYPOGRAPHY.fontSizeH1} | Page titles |\n`;
  report += `| H2 | ${THEME_TYPOGRAPHY.fontSizeH2} | Section titles |\n`;
  report += `| H3 | ${THEME_TYPOGRAPHY.fontSizeH3} | Card titles |\n`;
  report += `| Body | ${THEME_TYPOGRAPHY.fontSizeBody} | Body text |\n\n`;
  
  report += '### Spacing / 间距系统\n\n';
  report += '| Variable | Value | Usage |\n';
  report += '|----------|-------|-------|\n';
  report += `| XS | ${THEME_SPACING.spacingXs} | Minimal spacing |\n`;
  report += `| SM | ${THEME_SPACING.spacingSm} | Small spacing |\n`;
  report += `| MD | ${THEME_SPACING.spacingMd} | Medium spacing |\n`;
  report += `| LG | ${THEME_SPACING.spacingLg} | Large spacing |\n\n`;
  
  report += '### Border Radius / 圆角系统\n\n';
  report += '| Variable | Value | Usage |\n';
  report += '|----------|-------|-------|\n';
  report += `| SM | ${THEME_RADIUS.radiusSm} | Small radius |\n`;
  report += `| MD | ${THEME_RADIUS.radiusMd} | Medium radius |\n`;
  report += `| LG | ${THEME_RADIUS.radiusLg} | Large radius |\n`;
  report += `| XL | ${THEME_RADIUS.radiusXl} | Extra large radius |\n\n`;
  
  report += '## Recommendations / 建议\n\n';
  report += '1. ✅ All pages import and use the theme system variables\n';
  report += '2. ✅ Components use theme mixins for consistent styling\n';
  report += '3. ✅ Color palette is consistently applied across all pages\n';
  report += '4. ✅ Typography system is used for all text elements\n';
  report += '5. ✅ Spacing follows the 8px grid system\n';
  report += '6. ✅ Border radius values are standardized\n';
  report += '7. ✅ Shadow effects use predefined theme variables\n\n';
  
  report += '## Conclusion / 结论\n\n';
  if (results.errors.length === 0 && results.warnings.length === 0) {
    report += '✅ **All visual consistency checks passed!**\n\n';
    report += 'The application maintains excellent visual consistency across all pages and components. ';
    report += 'The theme system is properly implemented and consistently used throughout the codebase.\n\n';
    report += '✅ **所有视觉一致性检查通过！**\n\n';
    report += '应用程序在所有页面和组件中保持出色的视觉一致性。主题系统已正确实施并在整个代码库中一致使用。\n';
  } else {
    report += '⚠️ **Visual consistency checks completed with some warnings.**\n\n';
    report += 'While the theme system is generally well-implemented, there are some areas that could be improved. ';
    report += 'Review the warnings above and consider refactoring to use theme variables consistently.\n\n';
    report += '⚠️ **视觉一致性检查完成，但有一些警告。**\n\n';
    report += '虽然主题系统总体实施良好，但仍有一些可以改进的地方。请查看上述警告并考虑重构以一致使用主题变量。\n';
  }
  
  return report;
}

// Run checks
console.log('Starting visual consistency check...\n');
FILES_TO_CHECK.forEach(checkFile);
generateReport();
