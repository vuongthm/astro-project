import { LANGS } from '../types/collections';

export function langPaths() {
  return LANGS.map(lang => ({ params: { lang } }));
}

/**
 * Hàm phân tích ID bài viết thông minh, tương thích với mọi cơ chế Slugify của Astro.
 * Ví dụ đầu vào:
 * - "unnamed-years/chapter-01.en.md" -> baseSlug: "unnamed-years/chapter-01", lang: "en"
 * - "unnamed-years/chapter-01.en"    -> baseSlug: "unnamed-years/chapter-01", lang: "en"
 * - "unnamed-years/chapter-01en"     -> baseSlug: "unnamed-years/chapter-01", lang: "en"
 */
export function parseEntryId(id: string): { baseSlug: string; lang: 'vi' | 'en' } | null {
  // 1. Loại bỏ phần đuôi mở rộng tệp .md hoặc .mdx nếu có
  const clean = id.replace(/\.mdx?$/, '');

  // 2. Sử dụng Regex linh hoạt cho phép có hoặc không có dấu chấm ngăn cách ngôn ngữ
  const match = clean.match(/^(.+?)\.?([vV][iI]|[eE][nN])$/);
  if (!match) return null;

  const [_, baseSlug, lang] = match;
  return {
    baseSlug,
    lang: lang.toLowerCase() as 'vi' | 'en'
  };
}