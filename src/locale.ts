/**
 * Runtime-supported locales and translation-catalogue coverage.
 *
 * SUPPORTED_LOCALES is the set the runtime may select. CATALOGUE_LOCALES is deliberately
 * separate: a locale must not be advertised as fully translated merely because Intl can
 * format it. Products may ship incrementally translated catalogues and fall back explicitly.
 */
export const SUPPORTED_LOCALES = ["en", "de", "fr", "es", "ru", "zh-CN", "zh-TW"] as const;
export type Locale = (typeof SUPPORTED_LOCALES)[number];

/** Locales for which the shared Foundation Design catalogue currently has reviewed copy. */
export const CATALOGUE_LOCALES = ["en", "de"] as const;
export type CatalogueLocale = (typeof CATALOGUE_LOCALES)[number];

export function isLocale(value: string): value is Locale {
  return (SUPPORTED_LOCALES as readonly string[]).includes(value);
}

export function isCatalogueLocale(value: string): value is CatalogueLocale {
  return (CATALOGUE_LOCALES as readonly string[]).includes(value);
}

export const RTL_LOCALES: readonly string[] = ["ar", "he", "fa", "ur"];
