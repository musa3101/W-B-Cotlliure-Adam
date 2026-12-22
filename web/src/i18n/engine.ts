import { DEFAULT_LANG, LANG_STORAGE_KEY, SUPPORTED_LANGS, type Dict, type Lang } from './types';
import { es } from './es';
import { en } from './en';
import { ar } from './ar';

const DICTS: Record<Lang, Dict> = { es, en, ar };

export function normalizeLang(raw: string | null | undefined): Lang {
  if (raw === 'en' || raw === 'ar' || raw === 'es') return raw;
  return DEFAULT_LANG;
}

export function getCurrentLang(): Lang {
  if (typeof window === 'undefined') return DEFAULT_LANG;
  try {
    const stored = localStorage.getItem(LANG_STORAGE_KEY);
    if (stored && (SUPPORTED_LANGS as readonly string[]).includes(stored)) {
      return stored as Lang;
    }
  } catch {}
  return normalizeLang(document.documentElement.getAttribute('lang'));
}

export function getDir(lang: Lang): 'rtl' | 'ltr' {
  return lang === 'ar' ? 'rtl' : 'ltr';
}

export function t(key: string, lang: Lang = getCurrentLang()): string {
  return DICTS[lang]?.[key] ?? DICTS[DEFAULT_LANG]?.[key] ?? key;
}

function applyAttributeBindings(el: Element, lang: Lang) {
  const spec = el.getAttribute('data-i18n-attr');
  if (!spec) return;
  spec.split(',').forEach((pair) => {
    const sepIdx = pair.indexOf(':');
    if (sepIdx === -1) return;
    const attrName = pair.slice(0, sepIdx).trim();
    const key = pair.slice(sepIdx + 1).trim();
    if (!attrName || !key) return;
    const val = t(key, lang);
    if (val) el.setAttribute(attrName, val);
  });
}

export function applyLanguage(rawLang: Lang, persist = true) {
  const lang = normalizeLang(rawLang);
  const dir = getDir(lang);

  document.documentElement.setAttribute('lang', lang);
  document.documentElement.setAttribute('dir', dir);

  if (persist) {
    try {
      localStorage.setItem(LANG_STORAGE_KEY, lang);
    } catch {}
  }

  // Plain text nodes
  document.querySelectorAll('[data-i18n]').forEach((el) => {
    const key = el.getAttribute('data-i18n');
    if (!key) return;
    const val = t(key, lang);
    if (val) el.textContent = val;
  });

  // Rich HTML nodes (strictly from our static dictionaries)
  document.querySelectorAll('[data-i18n-html]').forEach((el) => {
    const key = el.getAttribute('data-i18n-html');
    if (!key) return;
    const val = t(key, lang);
    if (val) el.innerHTML = val;
  });

  // Attribute bindings (aria-label, alt, title, placeholder)
  document.querySelectorAll('[data-i18n-attr]').forEach((el) => {
    applyAttributeBindings(el, lang);
  });

  // Page <title> and <meta name="description">
  const titleKey = document.body?.getAttribute('data-i18n-title');
  if (titleKey) {
    document.title = t(titleKey, lang);
  }
  const descKey = document.body?.getAttribute('data-i18n-desc');
  if (descKey) {
    const metaDesc = document.querySelector('meta[name="description"]');
    if (metaDesc) metaDesc.setAttribute('content', t(descKey, lang));
  }

  // Sync all ES · EN · AR buttons (Header mobile + desktop)
  document.querySelectorAll<HTMLElement>('[data-lang-btn]').forEach((btn) => {
    const btnLang = btn.getAttribute('data-lang-btn');
    const isActive = btnLang === lang;
    btn.setAttribute('aria-pressed', String(isActive));
    btn.setAttribute('aria-current', isActive ? 'true' : 'false');
    btn.classList.toggle('is-active', isActive);
  });

  window.dispatchEvent(new CustomEvent('ca:langchange', { detail: { lang, dir } }));
}

export function initI18n() {
  const initial = getCurrentLang();
  applyLanguage(initial, false);

  document.querySelectorAll<HTMLElement>('[data-lang-btn]').forEach((btn) => {
    if (btn.dataset.i18nBound === 'true') return;
    btn.dataset.i18nBound = 'true';
    btn.addEventListener('click', () => {
      const target = normalizeLang(btn.getAttribute('data-lang-btn'));
      applyLanguage(target, true);
    });
  });
}
