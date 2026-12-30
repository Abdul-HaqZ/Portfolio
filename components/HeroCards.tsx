"use client";

import Image from "next/image";
import { useCallback, useRef, useState } from "react";
import type { Project } from "@/lib/content";

/**
 * Original card-orbit hero: project cards drop in with stagger,
 * float in a 3D stack, and the front card can be swiped/dragged
 * (or clicked / arrowed) to cycle. Transform + opacity only.
 * Reduced motion: static stack, no orbit/drop (see globals.css).
 */
export default function HeroCards({
  projects,
  labels,
}: {
  projects: Project[];
  labels: { swipe: string; next: string; prev: string; openWork: string; liveDemo: string; liveSite: string };
}) {
  const [active, setActive] = useState(0);
  const [drag, setDrag] = useState(0);
  const [tilt, setTilt] = useState({ x: 0, y: 0 });
  const startX = useRef<number | null>(null);
  const moved = useRef(false);
  const n = projects.length;

  const cycle = useCallback(
    (dir: 1 | -1) => setActive((a) => (a + dir + n) % n),
    [n],
  );

  const onPointerDown = (e: React.PointerEvent) => {
    startX.current = e.clientX;
    moved.current = false;
    (e.currentTarget as HTMLElement).setPointerCapture?.(e.pointerId);
  };
  const onPointerMove = (e: React.PointerEvent) => {
    if (startX.current === null) return;
    const dx = e.clientX - startX.current;
    if (Math.abs(dx) > 6) moved.current = true;
    setDrag(Math.max(-160, Math.min(160, dx)));
  };
  const endDrag = () => {
    if (startX.current === null) return;
    if (drag < -60) cycle(1);
    else if (drag > 60) cycle(-1);
    else if (!moved.current) cycle(1); // simple click advances
    startX.current = null;
    setDrag(0);
  };

  const onMouseMove = (e: React.MouseEvent<HTMLDivElement>) => {
    if (!window.matchMedia("(pointer: fine)").matches) return;
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    const r = e.currentTarget.getBoundingClientRect();
    const px = (e.clientX - r.left) / r.width - 0.5;
    const py = (e.clientY - r.top) / r.height - 0.5;
    setTilt({ x: -py * 7, y: px * 10 });
  };

  return (
    <div className="relative mx-auto w-full max-w-[26rem] lg:max-w-none">
      <div
        className="hero-orbit relative h-[27rem] select-none overflow-hidden sm:h-[30rem] lg:h-[34rem]"
        style={{ perspective: "1300px" }}
        onMouseMove={onMouseMove}
        onMouseLeave={() => setTilt({ x: 0, y: 0 })}
      >
        {/* orbit ring */}
        <div
          aria-hidden="true"
          className="absolute left-1/2 top-1/2 h-[24rem] w-[24rem] max-w-[92vw] -translate-x-1/2 -translate-y-1/2 rounded-full border border-dashed border-accent-400/20 sm:h-[28rem] sm:w-[28rem]"
          style={{ transform: "translate(-50%,-50%) rotateX(68deg)" }}
        />
        <div
          className="absolute inset-0 transition-transform duration-300 ease-out"
          style={{
            transformStyle: "preserve-3d",
            transform: `rotateX(${tilt.x}deg) rotateY(${tilt.y}deg)`,
          }}
        >
          {projects.map((p, i) => {
            let offset = i - active;
            if (offset > n / 2) offset -= n;
            if (offset < -n / 2) offset += n;
            const abs = Math.abs(offset);
            const front = offset === 0;
            const x = offset * 58 + (front ? drag : 0);
            const z = -abs * 130;
            const rotY = offset * -24 + (front ? drag / 9 : 0);
            const rotZ = offset * 3.5;
            const scale = 1 - abs * 0.07;
            return (
              <div
                key={p.slug}
                className="hero-card-drop pointer-events-none absolute inset-0 flex items-center justify-center"
                style={{
                  zIndex: 20 - abs,
                  animationDelay: `${i * 140}ms`,
                  opacity: abs > 2 ? 0 : 1,
                  pointerEvents: front ? "auto" : "none",
                }}
              >
                <div
                  className="hero-card-float w-[min(19rem,80vw)]"
                  style={{ animationDelay: `${i * 0.7}s`, pointerEvents: front ? "auto" : "none" }}
                >
                  <article
                    role={front ? "button" : undefined}
                    tabIndex={front ? 0 : -1}
                    aria-label={front ? `${p.name} — ${labels.swipe}` : undefined}
                    onPointerDown={front ? onPointerDown : undefined}
                    onPointerMove={front ? onPointerMove : undefined}
                    onPointerUp={front ? endDrag : undefined}
                    onPointerCancel={front ? endDrag : undefined}
                    onKeyDown={
                      front
                        ? (e) => {
                            if (e.key === "ArrowRight") cycle(1);
                            if (e.key === "ArrowLeft") cycle(-1);
                            if (e.key === "Enter" || e.key === " ") {
                              e.preventDefault();
                              cycle(1);
                            }
                          }
                        : undefined
                    }
                    className={`overflow-hidden rounded-3xl border border-white/12 bg-navy-900 shadow-lift ${
                      front ? "cursor-grab touch-pan-y active:cursor-grabbing" : ""
                    }`}
                    style={{
                      transform: `translateX(${x}px) translateZ(${z}px) rotateY(${rotY}deg) rotateZ(${rotZ}deg) scale(${scale})`,
                      transition:
                        drag !== 0 && front
                          ? "none"
                          : "transform 0.65s cubic-bezier(0.22,1,0.36,1), opacity 0.5s ease",
                      transformStyle: "preserve-3d",
                      filter: abs ? `brightness(${1 - abs * 0.22})` : undefined,
                    }}
                  >
                    <div className="relative aspect-[16/10] overflow-hidden bg-navy-800">
                      {p.screenshot ? (
                        <Image
                          src={p.screenshot.src}
                          alt={p.screenshot.alt}
                          fill
                          sizes="320px"
                          priority={front}
                          className="pointer-events-none object-cover object-top"
                          draggable={false}
                        />
                      ) : (
                        <div className="flex h-full items-center justify-center bg-gradient-to-br from-navy-700 via-navy-900 to-navy-950">
                          <span className="font-display text-3xl font-bold text-white/90" dir="ltr">
                            {p.name}
                          </span>
                        </div>
                      )}
                      <span className="badge absolute bottom-3 start-3">{p.statusLabel}</span>
                    </div>
                    <div className="p-5">
                      <p className="eyebrow">{p.kind}</p>
                      <h3 className="mt-1.5 font-display text-xl font-bold leading-snug text-white" dir="ltr">
                        {p.name}
                      </h3>
                      <p className="mt-1.5 line-clamp-2 text-sm leading-relaxed rtl:leading-[2.2] rtl:pb-1 text-slate-300">
                        {p.summary}
                      </p>
                      {p.live && front ? (
                        <a
                          href={p.live}
                          target="_blank"
                          rel="noreferrer"
                          onPointerDown={(e) => e.stopPropagation()}
                          onClick={(e) => e.stopPropagation()}
                          className="btn-primary mt-4 px-5 py-2.5 text-sm"
                        >
                          {p.status === "flagship" ? labels.liveDemo : labels.liveSite} <span aria-hidden="true">↗</span>
                        </a>
                      ) : null}
                    </div>
                  </article>
                </div>
              </div>
            );
          })}
        </div>
      </div>

      {/* Controls */}
      <div className="relative z-30 mt-2 flex items-center justify-center gap-4">
        <button
          type="button"
          onClick={() => cycle(-1)}
          aria-label={labels.prev}
          className="flex h-10 w-10 items-center justify-center rounded-full border border-white/15 bg-white/[0.03] text-slate-200 transition-colors hover:border-accent-400/60 hover:text-white"
        >
          <span aria-hidden="true" className="rtl:-scale-x-100">←</span>
        </button>
        <div className="flex items-center gap-2" aria-hidden="true">
          {projects.map((p, i) => (
            <span
              key={p.slug}
              className={`h-1.5 rounded-full transition-all duration-300 ${
                i === active ? "w-6 bg-accent-400" : "w-1.5 bg-white/25"
              }`}
            />
          ))}
        </div>
        <button
          type="button"
          onClick={() => cycle(1)}
          aria-label={labels.next}
          className="flex h-10 w-10 items-center justify-center rounded-full border border-white/15 bg-white/[0.03] text-slate-200 transition-colors hover:border-accent-400/60 hover:text-white"
        >
          <span aria-hidden="true" className="rtl:-scale-x-100">→</span>
        </button>
      </div>
      <p className="mt-3 text-center font-mono text-[11px] uppercase tracking-[0.18em] text-faint">
        {labels.swipe}
      </p>
      <div className="mt-4 text-center">
        <a href="#projects" className="btn-secondary px-6 py-3 text-sm">
          {labels.openWork}
          <span aria-hidden="true" className="rtl:-scale-x-100">→</span>
        </a>
      </div>
    </div>
  );
}
