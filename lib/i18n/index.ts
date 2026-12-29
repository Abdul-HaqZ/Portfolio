import { en, type Dictionary } from "./en";
import { de } from "./de";
import { ur } from "./ur";
import { ar } from "./ar";
import { it } from "./it";
import { zh } from "./zh";

export const locales = ["en", "de", "ur", "ar", "it", "zh"] as const;
export type Locale = (typeof locales)[number];
export const defaultLocale: Locale = "en";

/** Native name shown in the language switcher. */
export const localeNames: Record<Locale, string> = {
  en: "English",
  de: "Deutsch",
  ur: "اردو",
  ar: "العربية",
  it: "Italiano",
  zh: "中文",
};

export const rtlLocales: Locale[] = ["ur", "ar"];

export function isLocale(value: string): value is Locale {
  return (locales as readonly string[]).includes(value);
}

export type { Dictionary };

const dictionaries: Record<Locale, Dictionary> = { en, de, ur, ar, it, zh };

export function getDictionary(locale: Locale): Dictionary {
  return dictionaries[locale];
}
