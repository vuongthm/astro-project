import rss from '@astrojs/rss';
import { getCollection } from 'astro:content';
import { NOTES_IDS, STORY_IDS } from '../../generated/collections';
import type { Lang } from '../../types/collections';

export async function getStaticPaths() {
  return [
    { params: { lang: 'vi' } },
    { params: { lang: 'en' } }
  ];
}

export async function GET(context: any) {
  const { lang } = context.params as { lang: Lang };
  const siteUrl = 'https://vuongthm.github.io';

  const allEntries: any[] = [];

  // Gom toàn bộ collections
  const collections = [...NOTES_IDS, ...STORY_IDS];
  for (const collId of collections) {
    try {
      const entries = await getCollection(collId as any);
      allEntries.push(...entries);
    } catch {}
  }

  // Lọc theo ngôn ngữ và định dạng RSS
  const rssItems = allEntries
    .filter(entry => entry.data.lang === lang && !entry.data.draft)
    .sort((a, b) => b.data.date.valueOf() - a.data.date.valueOf())
    .map(entry => {
      const isNote = NOTES_IDS.includes(entry.collection as any);
      const cleanId = entry.id.replace(/\.(vi|en)$/, '');
      const path = isNote 
        ? `/${lang}/notes/${entry.collection}/${cleanId}/`
        : `/${lang}/stories/${cleanId}/`;

      return {
        title: entry.data.title,
        pubDate: entry.data.date,
        description: entry.data.description || '',
        link: path
      };
    });

  return rss({
    title: `Minh Vuong — ${lang === 'vi' ? 'Kiến thức & Hồi ký' : 'Tech & Memoirs'}`,
    description: 'Technical networking notes and personal stories.',
    site: siteUrl,
    items: rssItems,
  });
}