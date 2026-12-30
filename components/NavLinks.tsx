"use client";

import Link from "next/link";
import { useEffect, useState } from "react";

export interface NavItem {
  id: string;
  href: string;
  label: string;
}

export default function NavLinks({
  items,
  variant = "desktop",
  onNavigate,
}: {
  items: NavItem[];
  variant?: "desktop" | "mobile";
  onNavigate?: () => void;
}) {
  const [active, setActive] = useState<string>("");

  useEffect(() => {
    const sections = items
      .map((i) => document.getElementById(i.id))
      .filter((el): el is HTMLElement => el !== null);
    if (sections.length === 0) return;
    const observer = new IntersectionObserver(
      (entries) => {
        for (const entry of entries) {
          if (entry.isIntersecting) setActive(entry.target.id);
        }
      },
      { rootMargin: "-30% 0px -60% 0px" },
    );
    sections.forEach((s) => observer.observe(s));
    return () => observer.disconnect();
  }, [items]);

  return (
    <ul
      className={
        variant === "mobile"
          ? "flex flex-col gap-1 text-[15px] font-medium"
          : "flex flex-nowrap items-center gap-x-0 text-[13px] font-medium"
      }
    >
      {items.map((item, i) => (
        <li key={item.id}>
          <Link
            href={item.href}
            aria-current={active === item.id ? "true" : undefined}
            onClick={onNavigate}
            className={
              active === item.id
                ? "block whitespace-nowrap rounded-lg px-3 py-2 text-accent-300 underline decoration-accent-400 decoration-2 underline-offset-8 xl:rounded-full xl:px-2 xl:py-1.5"
                : "block whitespace-nowrap rounded-lg px-3 py-2 text-muted transition-colors hover:bg-white/[0.04] hover:text-white xl:rounded-full xl:px-2 xl:py-1.5 xl:hover:bg-transparent"
            }
          >
            <span aria-hidden="true" dir="ltr" className="me-1.5 font-mono text-[11px] text-accent-400/80">
              {`// ${String(i + 1).padStart(2, "0")}`}
            </span>
            {item.label}
          </Link>
        </li>
      ))}
    </ul>
  );
}
