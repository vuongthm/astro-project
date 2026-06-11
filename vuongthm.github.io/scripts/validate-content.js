import { readFileSync, readdirSync, existsSync } from 'fs';
import { resolve, join } from 'path';
import { fileURLToPath } from 'url';

const __dirname = fileURLToPath(new URL('.', import.meta.url));
const root = resolve(__dirname, '..');
const config = JSON.parse(readFileSync(join(root, 'content-sources.json'), 'utf8'));

let hasError = false;

console.log('[Validate] Scanning markdown content consistency...');

for (const col of config.collections) {
  const dirPath = join(root, 'src', 'content', col.id);
  if (!existsSync(dirPath)) {
    console.error(`[Error] Linked content directory does not exist: ${dirPath}`);
    hasError = true;
    continue;
  }

  const scanFiles = (dir, baseDir = '') => {
    const items = readdirSync(dir, { withFileTypes: true });
    const mdFiles = [];

    for (const item of items) {
      if (item.isDirectory()) {
        mdFiles.push(...scanFiles(join(dir, item.name), join(baseDir, item.name)));
      } else if (item.isFile() && item.name.endsWith('.md')) {
        mdFiles.push(join(baseDir, item.name));
      }
    }
    return mdFiles;
  };

  const files = scanFiles(dirPath);
  const fileSet = new Set(files);

  for (const file of files) {
    const match = file.match(/^(.+)\.(vi|en)\.md$/);
    if (!match) {
      console.warn(`[Warning] File does not follow strict naming convention {slug}.{lang}.md: ${col.id}/${file}`);
      continue;
    }

    const [_, baseName, lang] = match;
    const oppositeLang = lang === 'vi' ? 'en' : 'vi';
    const oppositeFile = `${baseName}.${oppositeLang}.md`;

    if (!fileSet.has(oppositeFile)) {
      console.log(`[Missing Translation] ${col.id}/${file} is missing its ${oppositeLang.toUpperCase()} counterpart.`);
    }
  }
}

if (hasError) {
  console.error('[Validate] Failed validation. Please check the errors above.');
  process.exit(1);
} else {
  console.log('[Validate] Quality control check passed.');
}