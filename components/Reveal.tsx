"use client";

import { useEffect, useRef, type CSSProperties, type ReactNode } from "react";

/**
 * Reveal-on-scroll wrapper. The hidden state (.reveal) is applied
 * only from JS, so server-rendered content is never invisible
 * without JavaScript, and prefers-reduced-motion skips it entirely.
 */
export default function Reveal({
  children,
  className = "",
  delay = 0,
  style,
  as: Tag = "div",
  variant = "story",
}: {
  children: ReactNode;
  className?: string;
  /** Transition delay in ms, for staggering siblings. */
  delay?: number;
  style?: CSSProperties;
  as?: "div" | "li";
  /** "drop" = 3D card-drop entrance (rotateX perspective). */
  variant?: "story" | "drop";
}) {
  const ref = useRef<HTMLElement>(null);

  useEffect(() => {
    const el = ref.current;
    if (!el) return;
    if (
      window.matchMedia("(prefers-reduced-motion: reduce)").matches ||
      typeof IntersectionObserver === "undefined"
    ) {
      return;
    }
    if (variant === "drop") el.classList.add("reveal-drop");
    else el.classList.add("reveal", "reveal-story");
    if (delay) el.style.transitionDelay = `${delay}ms`;
    const observer = new IntersectionObserver(
      (entries) => {
        for (const entry of entries) {
          if (entry.isIntersecting) {
            el.classList.add("is-visible");
            observer.disconnect();
          }
        }
      },
      { threshold: 0.12, rootMargin: "0px 0px -8% 0px" },
    );
    observer.observe(el);
    return () => observer.disconnect();
  }, [delay, variant]);

  return (
    // @ts-expect-error polymorphic tag with shared ref
    <Tag ref={ref} className={className} style={style}>
      {children}
    </Tag>
  );
}
