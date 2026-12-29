"use client";

import { useEffect, useRef } from "react";

/**
 * Subtle mouse-follow glow for the hero. Transform/opacity only,
 * rAF-throttled, fine pointers only, off for reduced motion.
 */
export default function HeroMouse() {
  const ref = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const el = ref.current;
    const parent = el?.parentElement;
    if (!el || !parent) return;
    if (
      window.matchMedia("(prefers-reduced-motion: reduce)").matches ||
      !window.matchMedia("(pointer: fine)").matches
    ) {
      return;
    }
    let raf = 0;
    let tx = 0.5;
    let ty = 0.3;
    let cx = tx;
    let cy = ty;
    const tick = () => {
      cx += (tx - cx) * 0.08;
      cy += (ty - cy) * 0.08;
      el.style.transform = `translate(${cx * 100}%, ${cy * 100}%) translate(-50%, -50%)`;
      if (Math.abs(tx - cx) > 0.001 || Math.abs(ty - cy) > 0.001) {
        raf = requestAnimationFrame(tick);
      } else {
        raf = 0;
      }
    };
    const onMove = (e: PointerEvent) => {
      const r = parent.getBoundingClientRect();
      tx = (e.clientX - r.left) / r.width;
      ty = (e.clientY - r.top) / r.height;
      el.style.opacity = "1";
      if (!raf) raf = requestAnimationFrame(tick);
    };
    const onLeave = () => {
      el.style.opacity = "0";
    };
    parent.addEventListener("pointermove", onMove, { passive: true });
    parent.addEventListener("pointerleave", onLeave);
    return () => {
      parent.removeEventListener("pointermove", onMove);
      parent.removeEventListener("pointerleave", onLeave);
      if (raf) cancelAnimationFrame(raf);
    };
  }, []);

  return (
    <div aria-hidden="true" className="pointer-events-none absolute inset-0 overflow-hidden">
      <div
        ref={ref}
        className="absolute left-0 top-0 h-[34rem] w-[34rem] rounded-full opacity-0 transition-opacity duration-700"
        style={{
          background:
            "radial-gradient(circle, rgba(45,212,191,0.13) 0%, rgba(45,212,191,0.05) 40%, transparent 70%)",
          transform: "translate(50%, 30%) translate(-50%, -50%)",
          willChange: "transform, opacity",
        }}
      />
    </div>
  );
}
