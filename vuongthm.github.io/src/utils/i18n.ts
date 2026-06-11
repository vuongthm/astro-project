import type { Lang } from '../types/collections';

const ui = {
  vi: {
    'nav.home': 'Trang chủ',
    'nav.notes': 'Ghi chú',
    'nav.stories': 'Hồi ký',
    'nav.about': 'Giới thiệu',
    'nav.tags': 'Thẻ',
    'notes.readMore': 'Đọc tiếp',
    'notes.minRead': 'phút đọc',
    'notes.backToList': '← Về danh sách',
    'notes.search': 'Tìm nhanh...',
    'notes.tags': 'Tags',
    'stories.chapter': 'Chương',
    'stories.series': 'Bộ truyện',
    'stories.backToSeries': '← Về bộ hồi ký',
    'stories.continueReading': 'Tiếp tục đọc',
    'stories.focusMode': 'Chế độ tập trung',
    'theme.toggle': 'Thay đổi giao diện',
    'lang.switch': 'EN',
    'lang.switchFull': 'Switch to English',
    'toc.title': 'Mục lục bài viết',
    'bookmark.save': 'Lưu dấu trang',
    'bookmark.saved': 'Đã lưu vị trí đọc!',
    'bookmark.restore': 'Đã cuộn đến đoạn văn bạn đọc dở lần trước!',
    'footer.rights': 'Bảo lưu mọi quyền.',
    'common.loading': 'Đang tải dữ liệu...',
    'common.noResults': 'Không tìm thấy kết quả phù hợp',
  },
  en: {
    'nav.home': 'Home',
    'nav.notes': 'Notes',
    'nav.stories': 'Stories',
    'nav.about': 'About',
    'nav.tags': 'Tags',
    'notes.readMore': 'Read more',
    'notes.minRead': 'min read',
    'notes.backToList': '← Back to list',
    'notes.search': 'Quick search...',
    'notes.tags': 'Tags',
    'stories.chapter': 'Chapter',
    'stories.series': 'Series',
    'stories.backToSeries': '← Back to series',
    'stories.continueReading': 'Continue reading',
    'stories.focusMode': 'Focus mode',
    'theme.toggle': 'Toggle theme',
    'lang.switch': 'VI',
    'lang.switchFull': 'Chuyển sang Tiếng Việt',
    'toc.title': 'On This Page',
    'bookmark.save': 'Save position',
    'bookmark.saved': 'Reading position bookmarked!',
    'bookmark.restore': 'Scrolled to your bookmarked progress!',
    'footer.rights': 'All rights reserved.',
    'common.loading': 'Loading archives...',
    'common.noResults': 'No results matching your query',
  },
} as const;

type UIKeys = keyof typeof ui.vi;

export function useTranslations(lang: Lang) {
  return (key: UIKeys): string => ui[lang][key] ?? key;
}