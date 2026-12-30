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
  const rest = pathname.replace(new RegExp(`^/${current}(?=/|$)`), "");

  return (
    <nav aria-label={label}>
      <ul className="flex flex-wrap items-center gap-x-0.5 text-[13px]">
        {locales.map((locale) => (
          <li key={locale}>
            <Link
              href={`/${locale}${rest}`}
              hrefLang={locale}
              lang={locale}
              aria-current={locale === current ? "true" : undefined}
              className={
                locale === current
                  ? "rounded-md px-1.5 py-1 font-semibold text-white underline decoration-accent-400 decoration-2 underline-offset-4"
                  : "rounded-md px-1.5 py-1 font-medium text-faint transition-colors hover:text-slate-100"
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
