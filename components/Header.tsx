"use client";

import Link from "next/link";
import { useState } from "react";
import LanguageSwitcher from "@/components/LanguageSwitcher";
import NavLinks from "@/components/NavLinks";
import { site } from "@/lib/content";
import type { Dictionary, Locale } from "@/lib/i18n";

export default function Header({ locale, dict }: { locale: Locale; dict: Dictionary }) {
  const [open, setOpen] = useState(false);
  const nav = [
    { id: "expertise", href: `/${locale}#expertise`, label: dict.ui.nav.expertise },
    { id: "projects", href: `/${locale}#projects`, label: dict.ui.nav.projects },
    { id: "building", href: `/${locale}#building`, label: dict.ui.nav.building },
    { id: "experience", href: `/${locale}#experience`, label: dict.ui.nav.experience },
    { id: "initiatives", href: `/${locale}#initiatives`, label: dict.ui.nav.initiatives },
    { id: "contact", href: `/${locale}#contact`, label: dict.ui.nav.contact },
  ];
  return (
    <header className="sticky top-0 z-40 border-b border-white/[0.07] bg-navy-950/85 backdrop-blur-xl">
      <div className="mx-auto flex max-w-[88rem] items-center justify-between gap-3 px-5 py-3 sm:px-8">
        <Link
          href={`/${locale}`}
          className="group flex min-w-0 items-center gap-2.5"
          aria-label={`${site.name} — home`}
          onClick={() => setOpen(false)}
        >
          <span
            aria-hidden="true"
            dir="ltr"
            className="flex h-9 w-9 shrink-0 items-center justify-center rounded-xl border border-accent-400/40 bg-accent-400/10 font-mono text-xs font-bold text-accent-300 transition-colors group-hover:bg-accent-400/20"
          >
            AH
          </span>
          <span className="whitespace-nowrap text-[15px] font-semibold tracking-tight text-white">
            Abdul Haq Zulfiqar
          </span>
        </Link>

        {/* Desktop nav */}
        <nav aria-label="Primary" className="hidden min-w-0 min-[1400px]:block">
          <NavLinks items={nav} />
        </nav>
        <div className="hidden shrink-0 items-center gap-3 min-[1400px]:flex">
          <LanguageSwitcher current={locale} label={dict.ui.language} />
          <a
            href={site.github}
            target="_blank"
            rel="noreferrer"
            className="rounded-full border border-white/15 px-4 py-1.5 text-sm font-semibold text-slate-100 transition-colors hover:border-accent-400/60 hover:text-white"
          >
            GitHub
          </a>
        </div>

        {/* Mobile menu button */}
        <button
          type="button"
          aria-expanded={open}
          aria-controls="mobile-menu"
          aria-label={dict.ui.menu}
          onClick={() => setOpen((v) => !v)}
          className="flex shrink-0 items-center gap-2 rounded-full border border-white/15 px-3.5 py-2 text-sm font-semibold text-slate-100 transition-colors hover:border-accent-400/60 hover:text-white min-[1400px]:hidden"
        >
          <span aria-hidden="true" className="flex flex-col gap-[5px]">
            <span
              className={`block h-0.5 w-4 rounded bg-current transition-transform duration-300 ${open ? "translate-y-[7px] rotate-45" : ""}`}
            />
            <span
              className={`block h-0.5 w-4 rounded bg-current transition-opacity duration-300 ${open ? "opacity-0" : ""}`}
            />
            <span
              className={`block h-0.5 w-4 rounded bg-current transition-transform duration-300 ${open ? "-translate-y-[7px] -rotate-45" : ""}`}
            />
          </span>
          {dict.ui.menu}
        </button>
      </div>

      {/* Mobile panel: full nav + languages, nothing cut off */}
      {open ? (
        <div id="mobile-menu" className="border-t border-white/[0.07] min-[1400px]:hidden">
          <div className="mx-auto max-w-site px-5 py-4 sm:px-8">
            <nav aria-label="Primary">
              <NavLinks items={nav} variant="mobile" onNavigate={() => setOpen(false)} />
            </nav>
            <div className="mt-4 flex flex-wrap items-center justify-between gap-3 border-t border-white/[0.07] pt-4">
              <LanguageSwitcher current={locale} label={dict.ui.language} />
              <a
                href={site.github}
                target="_blank"
                rel="noreferrer"
                className="rounded-full border border-white/15 px-4 py-1.5 text-sm font-semibold text-slate-100 transition-colors hover:border-accent-400/60 hover:text-white"
              >
                GitHub
              </a>
            </div>
          </div>
        </div>
      ) : null}
    </header>
  );
}
