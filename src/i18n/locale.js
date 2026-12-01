export const SUPPORTED_LOCALES = ["pt", "en", "ko"];
export const SELECTABLE_LOCALES = ["pt", "en"];
export const DEFAULT_LOCALE = "pt";

export function normalizeLocale(value) {
  return SUPPORTED_LOCALES.includes(value) ? value : DEFAULT_LOCALE;
}
