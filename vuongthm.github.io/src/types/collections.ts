export type Lang = 'vi' | 'en';
export const LANGS: Lang[] = ['vi', 'en'];

export interface CollectionConfig {
  id: string;
  type: 'notes' | 'stories';
  label: { vi: string; en: string };
  icon: string;
  navOrder: number;
  color: 'tech' | 'story';
  sourcePath: string;
  remoteUrl?: string;
}