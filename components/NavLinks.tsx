"use client";

import Link from "next/link";
import { useEffect, useState } from "react";

export interface NavItem {
  id: string;
  href: string;
  label: string;
}

export default function NavLinks({ items }: { items: NavItem[] }) {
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
    <ul className="no-scrollbar flex items-center gap-x-1 overflow-x-auto whitespace-nowrap text-sm font-medium">
      {items.map((item, i) => (
        <li key={item.id} className="shrink-0">
          <Link
            href={item.href}
            aria-current={active === item.id ? "true" : undefined}
            className={
              active === item.id
                ? "block rounded-full px-3 py-1.5 text-accent-300 underline decoration-accent-400 decoration-2 underline-offset-8"
                : "block rounded-full px-3 py-1.5 text-muted transition-colors hover:text-white"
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
