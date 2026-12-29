"use client";

import { useEffect, useRef } from "react";

/**
 * Soft white blurred dot trailing the cursor. Accent only — the native
 * cursor stays visible. Eased rAF motion, transform/opacity only,
 * fine pointers only, off for touch and reduced motion.
 * On press it blinks: shrinks, darkens, then pulses back.
 */
export default function CursorDot() {
  const ref = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const el = ref.current;
    if (!el) return;
    if (
      window.matchMedia("(prefers-reduced-motion: reduce)").matches ||
      !window.matchMedia("(pointer: fine)").matches
    ) {
      return;
    }
    let raf = 0;
    let tx = -100;
    let ty = -100;
    let cx = tx;
    let cy = ty;
    let scale = 1;
    let targetScale = 1;
    let shown = false;

    const tick = () => {
      cx += (tx - cx) * 0.18;
      cy += (ty - cy) * 0.18;
      scale += (targetScale - scale) * 0.22;
      el.style.transform = `translate3d(${cx}px, ${cy}px, 0) translate(-50%, -50%) scale(${scale})`;
      if (
        Math.abs(tx - cx) > 0.1 ||
        Math.abs(ty - cy) > 0.1 ||
        Math.abs(targetScale - scale) > 0.01
      ) {
        raf = requestAnimationFrame(tick);
      } else {
        raf = 0;
      }
    };
    const kick = () => {
      if (!raf) raf = requestAnimationFrame(tick);
    };
    const onMove = (e: PointerEvent) => {
      tx = e.clientX;
      ty = e.clientY;
      if (!shown) {
        shown = true;
        cx = tx;
        cy = ty;
        el.style.opacity = "1";
      }
      kick();
    };
    const onDown = () => {
      targetScale = 0.55;
      el.style.filter = "blur(2px) brightness(0.45)";
      kick();
    };
    const onUp = () => {
      targetScale = 1.35;
      el.style.filter = "blur(2px) brightness(1.15)";
      kick();
      window.setTimeout(() => {
        targetScale = 1;
        el.style.filter = "blur(2px) brightness(1)";
        kick();
      }, 160);
    };
    const onLeave = () => {
      shown = false;
      el.style.opacity = "0";
    };
    window.addEventListener("pointermove", onMove, { passive: true });
    window.addEventListener("pointerdown", onDown, { passive: true });
    window.addEventListener("pointerup", onUp, { passive: true });
    document.documentElement.addEventListener("pointerleave", onLeave);
    return () => {
      window.removeEventListener("pointermove", onMove);
      window.removeEventListener("pointerdown", onDown);
      window.removeEventListener("pointerup", onUp);
      document.documentElement.removeEventListener("pointerleave", onLeave);
      if (raf) cancelAnimationFrame(raf);
    };
  }, []);

  return (
    <div
      ref={ref}
      aria-hidden="true"
      className="pointer-events-none fixed left-0 top-0 z-[60] h-9 w-9 rounded-full opacity-0 transition-[opacity,filter] duration-300"
      style={{
        background:
          "radial-gradient(circle, rgba(255,255,255,0.85) 0%, rgba(204,251,241,0.45) 35%, rgba(45,212,191,0.18) 60%, transparent 72%)",
        filter: "blur(2px) brightness(1)",
        mixBlendMode: "screen",
        willChange: "transform, opacity, filter",
      }}
    />
  );
}
