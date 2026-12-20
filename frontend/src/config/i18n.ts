import i18n from 'i18next';
import { initReactI18next } from 'react-i18next';
import { REGIONAL_DEFAULTS, SUPPORTED_LANGUAGES, type SupportedLanguageCode } from '@/config/regional';
import enTranslation from '@/locales/en/translation.json';
import siTranslation from '@/locales/si/translation.json';
import taTranslation from '@/locales/ta/translation.json';

export const LANGUAGE_STORAGE_KEY = 'edusphere.language';

const supportedSet = new Set<string>(SUPPORTED_LANGUAGES.map((lang) => lang.code));

export function resolveInitialLanguage(): SupportedLanguageCode {
  try {
    const stored = window.localStorage.getItem(LANGUAGE_STORAGE_KEY);
    if (stored && supportedSet.has(stored)) {
      return stored as SupportedLanguageCode;
    }
  } catch {
    // Ignore storage access errors in restricted environments
  }
  return REGIONAL_DEFAULTS.defaultLanguage;
}

export function applyDocumentLanguage(lang: SupportedLanguageCode): void {
  if (typeof document !== 'undefined') {
    document.documentElement.lang = lang;
  }
}

const initialLanguage = typeof window !== 'undefined' ? resolveInitialLanguage() : 'en';

void i18n.use(initReactI18next).init({
  resources: {
    en: { translation: enTranslation },
    si: { translation: siTranslation },
    ta: { translation: taTranslation },
  },
  lng: initialLanguage,
  fallbackLng: REGIONAL_DEFAULTS.defaultLanguage,
  supportedLngs: ['en', 'si', 'ta'],
  interpolation: {
    escapeValue: false,
  },
});

applyDocumentLanguage(initialLanguage);

i18n.on('languageChanged', (lng) => {
  const validLang = supportedSet.has(lng) ? (lng as SupportedLanguageCode) : 'en';
  applyDocumentLanguage(validLang);
  try {
    window.localStorage.setItem(LANGUAGE_STORAGE_KEY, validLang);
  } catch {
    // Ignore storage write errors
  }
});

export default i18n;

