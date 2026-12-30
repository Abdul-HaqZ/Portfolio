"use client";

import { useEffect, useRef, useState } from "react";
import {
  applyThemeChoice,
  storedThemeChoice,
  THEME_STORAGE_KEY,
  type ThemeChoice,
} from "@/lib/theme";

export interface ThemeLabels {
  label: string;
  day: string;
  night: string;
  mid: string;
  auto: string;
}

const OPTIONS: ThemeChoice[] = ["mid", "day", "night", "auto"];

function Icon({ choice }: { choice: ThemeChoice }) {
  const common = "h-4 w-4 shrink-0";
  if (choice === "day")
    return (
      <svg aria-hidden="true" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" className={common}>
        <circle cx="12" cy="12" r="4" />
        <path d="M12 2v2M12 20v2M4.9 4.9l1.4 1.4M17.7 17.7l1.4 1.4M2 12h2M20 12h2M4.9 19.1l1.4-1.4M17.7 6.3l1.4-1.4" strokeLinecap="round" />
      </svg>
    );
  if (choice === "night")
    return (
      <svg aria-hidden="true" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" className={common}>
        <path d="M21 12.8A9 9 0 1 1 11.2 3a7 7 0 0 0 9.8 9.8Z" strokeLinejoin="round" />
      </svg>
    );
  if (choice === "mid")
    return (
      <svg aria-hidden="true" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" className={common}>
        <path d="M12 3a9 9 0 1 0 9 9h-9V3Z" strokeLinejoin="round" />
        <path d="M12 3a9 9 0 0 1 9 9h-9V3Z" fill="currentColor" stroke="none" />
      </svg>
    );
  return (
    <svg aria-hidden="true" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" className={common}>
      <circle cx="12" cy="12" r="9" />
      <path d="M12 7v5l3 3" strokeLinecap="round" strokeLinejoin="round" />
    </svg>
  );
}

/**
 * Theme chooser for the top bar. Mid is the default for first-time
 * visitors; Day/Night are manual overrides and Auto follows local time
 * of day with a gradually interpolated palette, refreshed every minute.
 * A stored choice is always respected.
 */
export default function ThemeSwitcher({
  labels,
  variant = "bar",
}: {
  labels: ThemeLabels;
  variant?: "bar" | "menu";
}) {
  const [choice, setChoice] = useState<ThemeChoice>("mid");
  const [open, setOpen] = useState(false);
  const ref = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const initial = storedThemeChoice();
    setChoice(initial);
    applyThemeChoice(initial);
  }, []);

  // Auto: re-interpolate every minute so colour drifts with the day.
  useEffect(() => {
    if (choice !== "auto") return;
    const id = setInterval(() => applyThemeChoice("auto"), 60_000);
    return () => clearInterval(id);
  }, [choice]);

  useEffect(() => {
    if (!open) return;
    const onDown = (e: PointerEvent) => {
      if (ref.current && !ref.current.contains(e.target as Node)) setOpen(false);
    };
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") setOpen(false);
    };
    document.addEventListener("pointerdown", onDown);
    document.addEventListener("keydown", onKey);
    return () => {
      document.removeEventListener("pointerdown", onDown);
      document.removeEventListener("keydown", onKey);
    };
  }, [open]);

  const choose = (next: ThemeChoice) => {
    setChoice(next);
    setOpen(false);
    try {
      localStorage.setItem(THEME_STORAGE_KEY, next);
    } catch {
      /* storage unavailable */
    }
    applyThemeChoice(next);
  };

  if (variant === "menu") {
    return (
      <div role="group" aria-label={labels.label} className="flex flex-wrap gap-2">
        {OPTIONS.map((option) => (
          <button
            key={option}
            type="button"
            aria-pressed={choice === option}
            onClick={() => choose(option)}
            className={
              choice === option
                ? "inline-flex items-center gap-1.5 rounded-full bg-accent-400 px-3.5 py-1.5 text-sm font-semibold text-navy-950"
                : "inline-flex items-center gap-1.5 rounded-full border border-white/15 px-3.5 py-1.5 text-sm font-semibold text-slate-100 transition-colors hover:border-accent-400/60 hover:text-white"
            }
          >
            <Icon choice={option} />
            {labels[option]}
          </button>
        ))}
      </div>
    );
  }

  return (
    <div ref={ref} className="relative">
      <button
        type="button"
        aria-haspopup="listbox"
        aria-expanded={open}
        aria-label={`${labels.label}: ${labels[choice]}`}
        onClick={() => setOpen((v) => !v)}
        className="inline-flex items-center gap-1.5 rounded-full border border-white/15 px-3.5 py-1.5 text-sm font-semibold text-slate-100 transition-colors hover:border-accent-400/60 hover:text-white"
      >
        <Icon choice={choice} />
        {labels[choice]}
        <span aria-hidden="true" className="text-[10px] text-faint">▾</span>
      </button>
      {open ? (
        <ul
          role="listbox"
          aria-label={labels.label}
          className="absolute end-0 top-full z-50 mt-2 w-44 overflow-hidden rounded-2xl border border-white/10 bg-navy-900 p-1.5 shadow-lift"
        >
          {OPTIONS.map((option) => (
            <li key={option}>
              <button
                type="button"
                role="option"
                aria-selected={choice === option}
                onClick={() => choose(option)}
                className={
                  choice === option
                    ? "flex w-full items-center gap-2.5 rounded-xl bg-accent-400/15 px-3 py-2 text-start text-sm font-semibold text-accent-300"
                    : "flex w-full items-center gap-2.5 rounded-xl px-3 py-2 text-start text-sm font-medium text-slate-200 transition-colors hover:bg-white/[0.05] hover:text-white"
                }
              >
                <Icon choice={option} />
                {labels[option]}
                {choice === option ? (
                  <span aria-hidden="true" className="ms-auto">✓</span>
                ) : null}
              </button>
            </li>
          ))}
        </ul>
      ) : null}
    </div>
  );
}
