"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { localeNames, locales, type Locale } from "@/lib/i18n";

export default function LanguageSwitcher({
  current,
  label,
}: {
  current: Locale;
  label: string;
}) {
  const pathname = usePathname() ?? `/${current}`;
  // Replace the locale segment, preserving the rest of the path and hash-less route.
  const rest = pathname.replace(new RegExp(`^/${current}(?=/|$)`), "");

  return (
    <nav aria-label={label}>
      <ul className="flex flex-wrap items-center gap-1 text-sm">
        {locales.map((locale) => (
          <li key={locale}>
            <Link
              href={`/${locale}${rest}`}
              hrefLang={locale}
              aria-current={locale === current ? "true" : undefined}
              className={
                locale === current
                  ? "rounded-full bg-pine-700 px-2.5 py-1 font-semibold text-paper-50"
                  : "rounded-full px-2.5 py-1 font-medium text-pine-800 transition-colors hover:bg-paper-100"
              }
            >
              {localeNames[locale]}
            </Link>
          </li>
        ))}
      </ul>
    </nav>
  );
}
