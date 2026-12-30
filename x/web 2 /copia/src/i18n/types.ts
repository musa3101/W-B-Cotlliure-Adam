export type Lang = 'es' | 'en' | 'ar';

export const SUPPORTED_LANGS: readonly Lang[] = ['es', 'en', 'ar'] as const;
export const DEFAULT_LANG: Lang = 'es';
export const LANG_STORAGE_KEY = 'ca_lang_v1';

export type Dict = Record<string, string>;
