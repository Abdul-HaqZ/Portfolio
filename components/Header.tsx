import Link from "next/link";
import LanguageSwitcher from "@/components/LanguageSwitcher";
import NavLinks from "@/components/NavLinks";
import { site } from "@/lib/content";
import type { Dictionary, Locale } from "@/lib/i18n";

export default function Header({ locale, dict }: { locale: Locale; dict: Dictionary }) {
  const nav = [
    { id: "expertise", href: `/${locale}#expertise`, label: dict.ui.nav.expertise },
    { id: "projects", href: `/${locale}#projects`, label: dict.ui.nav.projects },
    { id: "building", href: `/${locale}#building`, label: dict.ui.nav.building },
    { id: "experience", href: `/${locale}#experience`, label: dict.ui.nav.experience },
    { id: "contact", href: `/${locale}#contact`, label: dict.ui.nav.contact },
  ];
  return (
    <header className="sticky top-0 z-40 border-b border-white/[0.07] bg-navy-950/80 backdrop-blur-xl">
      <div className="mx-auto flex max-w-site flex-wrap items-center justify-between gap-x-4 gap-y-1 px-5 py-3 sm:px-8">
        <Link
          href={`/${locale}`}
          className="group flex min-w-0 items-center gap-2.5"
          aria-label={`${site.name} — home`}
        >
          <span
            aria-hidden="true"
            dir="ltr"
            className="flex h-9 w-9 shrink-0 items-center justify-center rounded-xl border border-accent-400/40 bg-accent-400/10 font-mono text-xs font-bold text-accent-300 transition-colors group-hover:bg-accent-400/20"
          >
            AH
          </span>
          <span className="truncate text-[15px] font-semibold tracking-tight text-white">
            Abdul Haq Zulfiqar
          </span>
        </Link>
        <nav aria-label="Primary" className="order-3 w-full min-w-0 lg:order-none lg:w-auto">
          <NavLinks items={nav} />
        </nav>
        <div className="flex shrink-0 items-center gap-3">
          <LanguageSwitcher current={locale} label={dict.ui.language} />
          <a
            href={site.github}
            target="_blank"
            rel="noreferrer"
            className="hidden rounded-full border border-white/15 px-4 py-1.5 text-sm font-semibold text-slate-100 transition-colors hover:border-accent-400/60 hover:text-white md:inline-block"
          >
            GitHub
          </a>
        </div>
      </div>
    </header>
  );
}
