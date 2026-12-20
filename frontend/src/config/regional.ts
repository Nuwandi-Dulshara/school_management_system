export type SupportedLanguageCode = 'en' | 'si' | 'ta';

export interface LanguageOption {
  code: SupportedLanguageCode;
  nativeLabel: string;
  englishLabel: string;
}

export const SUPPORTED_LANGUAGES: readonly LanguageOption[] = [
  { code: 'en', nativeLabel: 'English', englishLabel: 'English' },
  { code: 'si', nativeLabel: 'සිංහල', englishLabel: 'Sinhala' },
  { code: 'ta', nativeLabel: 'தமிழ்', englishLabel: 'Tamil' },
] as const;

/**
 * Configurable regional defaults for Sri Lankan educational institutions.
 * Note: Academic structures remain configurable data and are NOT hardcoded
 * into irreversible business rules (full academic engine scheduled for future phases).
 */
export const REGIONAL_DEFAULTS = {
  timezone: 'Asia/Colombo',
  currency: 'LKR',
  displayDateFormat: 'DD/MM/YYYY',
  defaultLanguage: 'en' as SupportedLanguageCode,
  supportedLanguages: SUPPORTED_LANGUAGES,
  educationLevels: [
    { id: 'primary', gradeRange: 'Grades 1–5', labelKey: 'regional.levels.primary' },
    { id: 'junior_secondary', gradeRange: 'Grades 6–9', labelKey: 'regional.levels.secondary' },
    { id: 'gce_ol', gradeRange: 'Grades 10–11', labelKey: 'regional.levels.gceOl' },
    { id: 'gce_al', gradeRange: 'Grades 12–13', labelKey: 'regional.levels.gceAl' },
  ],
} as const;

