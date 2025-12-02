const fs = require('fs');
const path = require('path');

function replaceInFile(filePath) {
  let content = fs.readFileSync(filePath, 'utf8');
  let modified = false;
  
  // 替换 variables 导入
  if (content.includes("@import '@/styles/variables'")) {
    content = content.replace(/@import '@\/styles\/variables'/g, "@import '@/styles/_variables.scss'");
    modified = true;
  }
  
  // 替换 mixins 导入
  if (content.includes("@import '@/styles/mixins'")) {
    content = content.replace(/@import '@\/styles\/mixins'/g, "@import '@/styles/_mixins.scss'");
    modified = true;
  }
  
  if (modified) {
    fs.writeFileSync(filePath, content, 'utf8');
    console.log(`✓ Fixed: ${filePath}`);
  }
}

function walkDir(dir) {
  const files = fs.readdirSync(dir);
  
  files.forEach(file => {
    const filePath = path.join(dir, file);
    const stat = fs.statSync(filePath);
    
    if (stat.isDirectory()) {
      if (!filePath.includes('node_modules') && !filePath.includes('dist')) {
        walkDir(filePath);
      }
    } else if (file.endsWith('.vue') || file.endsWith('.scss')) {
      replaceInFile(filePath);
    }
  });
}

console.log('开始修复导入路径...');
walkDir(path.join(__dirname, 'src'));
console.log('完成！');
