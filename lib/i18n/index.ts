import { en, type Dictionary } from "./en";
import { de } from "./de";
import { ur } from "./ur";
import { ar } from "./ar";

export const locales = ["en", "de", "ur", "ar"] as const;
export type Locale = (typeof locales)[number];
export const defaultLocale: Locale = "en";

/** Native name shown in the language switcher. */
export const localeNames: Record<Locale, string> = {
  en: "English",
  de: "Deutsch",
  ur: "اردو",
  ar: "العربية",
};

export const rtlLocales: Locale[] = ["ur", "ar"];

export function isLocale(value: string): value is Locale {
  return (locales as readonly string[]).includes(value);
}

export type { Dictionary };

const dictionaries: Record<Locale, Dictionary> = { en, de, ur, ar };

export function getDictionary(locale: Locale): Dictionary {
  return dictionaries[locale];
}
