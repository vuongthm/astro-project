import { readFileSync, symlinkSync, mkdirSync, existsSync, writeFileSync, rmSync, cpSync } from 'fs';
import { resolve, join, dirname } from 'path';
import { fileURLToPath } from 'url';
import { execSync } from 'child_process';

const __dirname = fileURLToPath(new URL('.', import.meta.url));
const root = resolve(__dirname, '..');
const config = JSON.parse(readFileSync(join(root, 'content-sources.json'), 'utf8'));

// Tạo thư mục content cơ sở nếu chưa tồn tại
const contentDir = join(root, 'src', 'content');
if (!existsSync(contentDir)) {
  mkdirSync(contentDir, { recursive: true });
}

// 1. Đồng bộ hóa nội dung
for (const col of config.collections) {
  const target = join(contentDir, col.id);
  const source = resolve(root, col.sourcePath);

  // Xóa liên kết hoặc thư mục cũ nếu có để làm sạch dữ liệu
  if (existsSync(target)) {
    rmSync(target, { recursive: true, force: true });
  }

  if (process.env.CI && col.remoteUrl) {
    console.log(`[CI Mode] Cloning remote repository for collection: ${col.id}`);
    try {
      execSync(`git clone --depth 1 ${col.remoteUrl} ${target}`, { stdio: 'inherit' });
    } catch (err) {
      console.error(`Failed to clone remote repository for ${col.id}:`, err);
    }
  } else {
    if (existsSync(source)) {
      console.log(`[Local Mode] Syncing local folder: ${source} -> ${target}`);
      try {
        symlinkSync(source, target, 'dir');
        console.log(`✓ Created Symlink for: ${col.id}`);
      } catch (e) {
        console.warn(`[Permissions Warning] Symlink failed, falling back to Directory Copy:`, e.message);
        cpSync(source, target, { recursive: true });
        console.log(`✓ Copied directory data for: ${col.id}`);
      }
    } else {
      console.error(`[Error] Local content source path not found: ${source}`);
    }
  }
}

// 2. Tự động tạo tệp TypeScript constants
const generatedDir = join(root, 'src', 'generated');
if (!existsSync(generatedDir)) {
  mkdirSync(generatedDir, { recursive: true });
}

const notesCollections = config.collections.filter(c => c.type === 'notes');
const storyCollections = config.collections.filter(c => c.type === 'stories');

const generatedContent = `// AUTO-GENERATED — Đừng sửa thủ công. Chạy: npm run sync
import type { CollectionConfig } from '../types/collections';

export const COLLECTIONS: CollectionConfig[] = [
${config.collections.map(c => `  {
    id: ${JSON.stringify(c.id)},
    type: ${JSON.stringify(c.type)},
    label: ${JSON.stringify(c.label)},
    icon: ${JSON.stringify(c.icon)},
    navOrder: ${c.navOrder},
    color: ${JSON.stringify(c.color)},
    sourcePath: ${JSON.stringify(c.sourcePath)}${c.remoteUrl ? `, remoteUrl: ${JSON.stringify(c.remoteUrl)}` : ''}
  }`).join(',\n')}
];

export const NOTES_IDS = [${notesCollections.map(c => `'${c.id}'`).join(', ')}] as const;
export const STORY_IDS = [${storyCollections.map(c => `'${c.id}'`).join(', ')}] as const;
export const COLLECTION_IDS = [${config.collections.map(c => `'${c.id}'`).join(', ')}] as const;

export type NoteCollectionId = typeof NOTES_IDS[number];
export type StoryCollectionId = typeof STORY_IDS[number];
`;

writeFileSync(join(generatedDir, 'collections.ts'), generatedContent.trim());
console.log('✓ Generated: src/generated/collections.ts');