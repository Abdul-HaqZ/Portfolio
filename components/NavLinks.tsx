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
    <ul className="flex flex-wrap items-center gap-x-1 gap-y-1 text-sm font-medium">
      {items.map((item) => (
        <li key={item.id}>
          <Link
            href={item.href}
            aria-current={active === item.id ? "true" : undefined}
            className={
              active === item.id
                ? "rounded-md px-2.5 py-1.5 text-accent-700 underline decoration-accent-600 decoration-2 underline-offset-8"
                : "rounded-md px-2.5 py-1.5 text-muted transition-colors hover:text-navy-900"
            }
          >
            {item.label}
          </Link>
        </li>
      ))}
    </ul>
  );
}
