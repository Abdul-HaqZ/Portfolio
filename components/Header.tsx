import Link from "next/link";
import LanguageSwitcher from "@/components/LanguageSwitcher";
import NavLinks from "@/components/NavLinks";
import { site } from "@/lib/content";
import type { Dictionary, Locale } from "@/lib/i18n";

export default function Header({ locale, dict }: { locale: Locale; dict: Dictionary }) {
  const nav = [
    { id: "projects", href: `/${locale}#projects`, label: dict.ui.nav.projects },
    { id: "building", href: `/${locale}#building`, label: dict.ui.nav.building },
    { id: "approach", href: `/${locale}#approach`, label: dict.ui.nav.howIBuild },
    { id: "skills", href: `/${locale}#skills`, label: dict.ui.nav.skills },
    { id: "experience", href: `/${locale}#experience`, label: dict.ui.nav.experience },
    { id: "contact", href: `/${locale}#contact`, label: dict.ui.nav.contact },
  ];
  return (
    <header className="sticky top-0 z-40 border-b border-line bg-white/95 backdrop-blur">
      <div className="mx-auto flex max-w-site flex-wrap items-center justify-between gap-x-4 gap-y-2 px-5 py-3 sm:px-8">
        <Link href={`/${locale}`} className="flex items-center gap-2.5" aria-label={`${site.name} — home`}>
          <span
            aria-hidden="true"
            className="flex h-8 w-8 items-center justify-center rounded-lg bg-navy-900 font-mono text-xs font-bold text-white"
          >
            AH
          </span>
          <span className="text-[15px] font-semibold tracking-tight text-navy-900">Abdul Haq Zulfiqar</span>
        </Link>
        <nav aria-label="Primary" className="order-3 w-full sm:order-none sm:w-auto">
          <NavLinks items={nav} />
        </nav>
        <div className="flex items-center gap-3">
          <LanguageSwitcher current={locale} label={dict.ui.language} />
          <a
            href={site.github}
            target="_blank"
            rel="noreferrer"
            className="hidden rounded-lg bg-navy-900 px-3.5 py-1.5 text-sm font-semibold text-white transition-colors hover:bg-navy-700 md:inline-block"
          >
            GitHub
          </a>
        </div>
      </div>
    </header>
  );
}
