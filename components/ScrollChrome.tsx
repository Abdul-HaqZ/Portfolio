"use client";

import { useEffect, useRef, useState } from "react";

/** Reading progress bar + back-to-top. rAF-throttled, transform only. */
export default function ScrollChrome({ topLabel }: { topLabel: string }) {
  const bar = useRef<HTMLDivElement>(null);
  const [showTop, setShowTop] = useState(false);

  useEffect(() => {
    let raf = 0;
    const update = () => {
      raf = 0;
      const max = document.documentElement.scrollHeight - window.innerHeight;
      const p = max > 0 ? Math.min(1, window.scrollY / max) : 0;
      if (bar.current) bar.current.style.transform = `scaleX(${p})`;
      setShowTop(window.scrollY > 900);
    };
    const onScroll = () => {
      if (!raf) raf = requestAnimationFrame(update);
    };
    update();
    window.addEventListener("scroll", onScroll, { passive: true });
    window.addEventListener("resize", onScroll);
    return () => {
      window.removeEventListener("scroll", onScroll);
      window.removeEventListener("resize", onScroll);
      if (raf) cancelAnimationFrame(raf);
    };
  }, []);

  return (
    <>
      <div aria-hidden="true" className="fixed inset-x-0 top-0 z-50 h-[2px]">
        <div
          ref={bar}
          className="h-full origin-left bg-accent-400 rtl:origin-right"
          style={{ transform: "scaleX(0)", willChange: "transform" }}
        />
      </div>
      <button
        type="button"
        aria-label={topLabel}
        onClick={() =>
          window.scrollTo({
            top: 0,
            behavior: window.matchMedia("(prefers-reduced-motion: reduce)").matches
              ? "auto"
              : "smooth",
          })
        }
        className={`fixed bottom-6 end-6 z-50 flex h-11 w-11 items-center justify-center rounded-full border border-white/15 bg-navy-900/90 text-accent-300 shadow-lift backdrop-blur transition-all duration-300 hover:border-accent-400/60 hover:text-accent-400 ${
          showTop ? "translate-y-0 opacity-100" : "pointer-events-none translate-y-3 opacity-0"
        }`}
      >
        <span aria-hidden="true">↑</span>
      </button>
    </>
  );
}
