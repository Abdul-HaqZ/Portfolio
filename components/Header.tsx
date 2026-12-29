import Link from "next/link";
import LanguageSwitcher from "@/components/LanguageSwitcher";
import { site } from "@/lib/content";
import type { Dictionary, Locale } from "@/lib/i18n";

export default function Header({ locale, dict }: { locale: Locale; dict: Dictionary }) {
  const nav = [
    { href: `/${locale}#projects`, label: dict.ui.nav.projects },
    { href: `/${locale}#building`, label: dict.ui.nav.building },
    { href: `/${locale}#how-i-build`, label: dict.ui.nav.howIBuild },
    { href: `/${locale}#skills`, label: dict.ui.nav.skills },
    { href: `/${locale}#experience`, label: dict.ui.nav.experience },
    { href: `/${locale}#contact`, label: dict.ui.nav.contact },
  ];
  return (
    <header className="sticky top-0 z-40 border-b border-paper-200 bg-paper-50/90 backdrop-blur">
      <div className="mx-auto flex max-w-site flex-wrap items-center justify-between gap-x-4 gap-y-2 px-5 py-3 sm:px-8">
        <Link href={`/${locale}`} className="flex items-baseline gap-2" aria-label={`${site.name} — home`}>
          <span className="font-display text-lg font-bold text-pine-800">Abdul Haq Zulfiqar</span>
          <span className="hidden text-xs font-medium uppercase tracking-widest text-amber2-700 md:inline">
            Applied AI
          </span>
        </Link>
        <nav aria-label="Primary">
          <ul className="flex flex-wrap items-center gap-x-5 gap-y-1 text-sm font-medium text-pine-800">
            {nav.map((item) => (
              <li key={item.href}>
                <Link href={item.href} className="transition-colors hover:text-amber2-700">
                  {item.label}
                </Link>
              </li>
            ))}
            <li>
              <a
                href={site.github}
                target="_blank"
                rel="noreferrer"
                className="rounded-full bg-pine-700 px-4 py-1.5 text-paper-50 transition-colors hover:bg-pine-600"
              >
                GitHub
              </a>
            </li>
          </ul>
        </nav>
        <LanguageSwitcher current={locale} label={dict.ui.language} />
      </div>
    </header>
  );
}
