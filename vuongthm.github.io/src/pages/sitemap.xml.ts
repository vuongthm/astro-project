import { getCollection } from 'astro:content';
import { NOTES_IDS, STORY_IDS } from '../generated/collections';

export async function GET() {
  const siteUrl = 'https://vuongthm.github.io';
  const langs = ['vi', 'en'];
  const staticPages = ['', 'about', 'notes', 'stories'];

  const urls: { [key: string]: { vi: string; en: string } } = {};

  // Khởi tạo các trang tĩnh
  for (const page of staticPages) {
    const key = `static::${page}`;
    urls[key] = {
      vi: `${siteUrl}/vi/${page}${page ? '/' : ''}`,
      en: `${siteUrl}/en/${page}${page ? '/' : ''}`
    };
  }

  // Khởi tạo động các tài liệu ghi chú và hồi ký
  const collections = [...NOTES_IDS, ...STORY_IDS];
  for (const collId of collections) {
    let entries: any[] = [];
    try {
      entries = await getCollection(collId as any);
    } catch {
      continue;
    }

    const isNote = NOTES_IDS.includes(collId as any);

    for (const entry of entries) {
      const match = entry.id.match(/^(.+)\.(vi|en)$/);
      if (!match) continue;
      const [_, baseSlug, lang] = match;

      const key = `${collId}::${baseSlug}`;
      if (!urls[key]) {
        urls[key] = { vi: '', en: '' };
      }

      const path = isNote 
        ? `/notes/${collId}/${baseSlug}/`
        : `/stories/${baseSlug}/`;

      urls[key][lang as 'vi' | 'en'] = `${siteUrl}/${lang}${path}`;
    }
  }

  let xml = `<?xml version="1.0" encoding="UTF-8"?>\n`;
  xml += `<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9" xmlns:xhtml="http://www.w3.org/1999/xhtml">\n`;

  for (const key of Object.keys(urls)) {
    const pair = urls[key];
    if (pair.vi) {
      xml += `  <url>\n    <loc>${pair.vi}</loc>\n`;
      if (pair.en) xml += `    <xhtml:link rel="alternate" hreflang="en" href="${pair.en}" />\n`;
      xml += `    <xhtml:link rel="alternate" hreflang="vi" href="${pair.vi}" />\n  </url>\n`;
    }
    if (pair.en) {
      xml += `  <url>\n    <loc>${pair.en}</loc>\n`;
      if (pair.vi) xml += `    <xhtml:link rel="alternate" hreflang="vi" href="${pair.vi}" />\n`;
      xml += `    <xhtml:link rel="alternate" hreflang="en" href="${pair.en}" />\n  </url>\n`;
    }
  }

  xml += `</urlset>`;

  return new Response(xml, {
    headers: { 'Content-Type': 'application/xml' }
  });
}