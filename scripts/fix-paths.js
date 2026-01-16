import fs from 'fs';
import path from 'path';

const SRC_DIR = path.resolve('src');

function replaceInFile(filePath) {
  let content = fs.readFileSync(filePath, 'utf8');

  // Заменяем /icons/, /videos/, /images/ на относительные
  content = content.replace(/(["'`])\/(icons|videos|images)\//g, `$1./$2/`);

  fs.writeFileSync(filePath, content, 'utf8');
}

function walk(dir) {
  fs.readdirSync(dir).forEach(file => {
    const fullPath = path.join(dir, file);
    if (fs.statSync(fullPath).isDirectory()) {
      walk(fullPath);
    } else if (/\.(jsx?|tsx?)$/.test(file)) {
      replaceInFile(fullPath);
    }
  });
}

walk(SRC_DIR);
console.log('✅ Пути к ресурсам исправлены на относительные.');
