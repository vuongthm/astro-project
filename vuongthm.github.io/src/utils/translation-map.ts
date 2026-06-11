import { getCollection } from 'astro:content';
import { NOTES_IDS, STORY_IDS } from '../generated/collections';
import type { Lang } from '../types/collections';
import { parseEntryId } from './static-paths';

export type TranslationMap = Map<string, string>;

export async function buildTranslationMap(): Promise<TranslationMap> {
  const map = new Map<string, string>();
  
  // 1. Ánh xạ tĩnh cho các trang danh mục (Hub pages)
  const staticPages = ['', 'about', 'notes', 'stories', 'tags'];
  for (const page of staticPages) {
    const viPath = `/vi/${page}${page ? '/' : ''}`;
    const enPath = `/en/${page}${page ? '/' : ''}`;
    map.set(viPath, enPath);
    map.set(enPath, viPath);
  }

  const groups = new Map<string, Map<Lang, string>>();
  const collections = [...NOTES_IDS, ...STORY_IDS];

  for (const collId of collections) {
    let entries: any[] = [];
    try {
      entries = await getCollection(collId as any);
    } catch {
      continue;
    }

    for (const entry of entries) {
      const parsed = parseEntryId(entry.id);
      if (!parsed) continue;
      const { baseSlug, lang } = parsed;

      const groupKey = `${collId}::${baseSlug}`;
      if (!groups.has(groupKey)) {
        groups.set(groupKey, new Map());
      }
      
      const url = buildUrl(collId, baseSlug, lang as Lang);
      groups.get(groupKey)!.set(lang as Lang, url);
    }
  }

  // 2. Tạo liên kết song ngữ chéo cho bài viết chi tiết
  for (const [_, langMap] of groups) {
    const viUrl = langMap.get('vi');
    const enUrl = langMap.get('en');
    if (viUrl && enUrl) {
      map.set(viUrl, enUrl);
      map.set(enUrl, viUrl);
    }
  }

  return map;
}

function buildUrl(collId: string, baseSlug: string, lang: Lang): string {
  const isNote = NOTES_IDS.includes(collId as any);
  if (isNote) {
    return `/${lang}/notes/${collId}/${baseSlug}/`;
  } else {
    return `/${lang}/stories/${baseSlug}/`;
  }
}