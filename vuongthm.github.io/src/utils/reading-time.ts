import type { Lang } from '../types/collections';

export function getReadingTime(content: string, lang: Lang = 'vi'): number {
  const cleaned = content
    .replace(/---[\s\S]*?---/, '') // Lọc frontmatter
    .replace(/```[\s\S]*?```/g, '') // Lọc block code
    .replace(/<[^>]+>/g, '') // Lọc thẻ HTML
    .replace(/[#*`>\[\]()!]/g, '');

  const words = cleaned.trim().split(/\s+/).filter(Boolean).length;
  // Tốc độ chuẩn: Tiếng Việt 180 từ/phút, Tiếng Anh 230 từ/phút
  const wordsPerMinute = lang === 'vi' ? 180 : 230;
  return Math.max(1, Math.ceil(words / wordsPerMinute));
}