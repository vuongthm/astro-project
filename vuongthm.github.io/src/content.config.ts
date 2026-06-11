import { defineCollection, z } from 'astro:content';
import { glob } from 'astro/loaders';
import { NOTES_IDS, STORY_IDS } from './generated/collections';

// Bộ xử lý ngày tháng an toàn tránh sập ứng dụng khi gặp lỗi định dạng hoặc lệch luồng Vite
const safeDate = z.union([
  z.date(),
  z.string().transform((val) => {
    const parsed = new Date(val);
    return isNaN(parsed.getTime()) ? new Date() : parsed;
  }),
  z.record(z.any()).transform((val) => {
    const keys = ['created', 'published', 'date', 'updated'];
    for (const key of keys) {
      if (val && val[key]) {
        const parsed = new Date(val[key]);
        if (!isNaN(parsed.getTime())) return parsed;
      }
    }
    return new Date();
  }),
  z.any().transform(() => new Date())
]);

// Cấu trúc Schema cơ sở mềm dẻo với các giá trị dự phòng mặc định (Fallback)
const baseSchema = z.object({
  title: z.string().default('Untitled'),
  description: z.string().default('No description provided.'),
  date: safeDate.default(() => new Date()),
  lang: z.enum(['vi', 'en']).default('vi'),
  tags: z.array(z.string()).default([]),
  draft: z.boolean().default(false),
  prev: z.string().optional(),
  prev_title: z.string().optional(),
  next: z.string().optional(),
  next_title: z.string().optional(),
});

// Cấu trúc Ghi chú mạng
const noteSchema = baseSchema.extend({
  category: z.string().default('General'),
});

// Cấu trúc Hồi ký tự sự (Tự động dự phòng chương và bộ truyện nếu thiếu frontmatter)
const storySchema = baseSchema.extend({
  series: z.string().default('Personal'),
  chapter: z.coerce.number().default(1),
  cover: z.string().optional(),
});

const collectionEntries: Record<string, ReturnType<typeof defineCollection>> = {};

// Tự động khởi tạo và gán Schema động dựa trên generated/collections.ts
for (const id of NOTES_IDS) {
  collectionEntries[id] = defineCollection({
    loader: glob({ pattern: '**/*.md', base: `./src/content/${id}` }),
    schema: noteSchema,
  });
}

for (const id of STORY_IDS) {
  collectionEntries[id] = defineCollection({
    loader: glob({ pattern: '**/*.md', base: `./src/content/${id}` }),
    schema: storySchema,
  });
}

export const collections = collectionEntries;