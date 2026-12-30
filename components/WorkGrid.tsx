"use client";

import { useMemo, useState } from "react";
import { CardActions, ProjectVisual, StackChips } from "@/components/ProjectCard";
import type { Project } from "@/lib/content";
import type { Dictionary, Locale } from "@/lib/i18n";

type Category = "ai" | "client" | "web" | "mobile";
type Filter = "all" | Category;

/** Category membership by slug. A project can sit in several filters. */
const CATEGORIES: Record<string, Category[]> = {
  belegpilot: ["ai", "web"],
  anfragepilot: ["ai", "web"],
  "ai-puzzle-solver": ["ai", "web"],
  "weather-dashboard-chatbot": ["ai", "web"],
  evolvemyco: ["client", "web"],
  "modern-rice-mills": ["client", "web"],
  "rana-japan-international": ["client", "web"],
  medmappk: ["mobile"],
  "featured-events-web": ["web"],
  "mern-notes-app-devops": ["web"],
};

export default function WorkGrid({
  projects,
  locale,
  labels,
  groupLabel,
}: {
  projects: Project[];
  locale: Locale;
  labels: {
    filters: Dictionary["sections"]["filters"];
    liveDemo: string;
    liveSite: string;
    viewCode: string;
    caseStudy: string;
    stackLabel: string;
  };
  groupLabel: string;
}) {
  const [filter, setFilter] = useState<Filter>("all");

  const counts = useMemo(() => {
    const c: Record<Filter, number> = { all: projects.length, ai: 0, client: 0, web: 0, mobile: 0 };
    for (const p of projects) {
      for (const cat of CATEGORIES[p.slug] ?? []) c[cat] += 1;
    }
    return c;
  }, [projects]);

  const visible = useMemo(
    () =>
      filter === "all"
        ? projects
        : projects.filter((p) => (CATEGORIES[p.slug] ?? []).includes(filter)),
    [projects, filter],
  );

  const options: { id: Filter; label: string }[] = [
    { id: "all", label: labels.filters.all },
    { id: "ai", label: labels.filters.ai },
    { id: "client", label: labels.filters.client },
    { id: "web", label: labels.filters.web },
    { id: "mobile", label: labels.filters.mobile },
  ];

  return (
    <div>
      <div role="group" aria-label={groupLabel} className="flex flex-wrap items-center gap-2">
        {options.map((opt) => {
          const active = filter === opt.id;
          return (
            <button
              key={opt.id}
              type="button"
              aria-pressed={active}
              onClick={() => setFilter(opt.id)}
              className={
                active
                  ? "inline-flex items-center gap-2 rounded-full bg-accent-400 px-4 py-2 text-sm font-semibold text-navy-950 transition-all duration-300"
                  : "inline-flex items-center gap-2 rounded-full border border-white/10 bg-white/[0.03] px-4 py-2 text-sm font-medium text-slate-300 transition-all duration-300 hover:border-accent-400/50 hover:text-white"
              }
            >
              {opt.label}
              <span
                aria-hidden="true"
                dir="ltr"
                className={`font-mono text-[11px] font-bold ${active ? "text-navy-800" : "text-faint"}`}
              >
                {counts[opt.id]}
              </span>
            </button>
          );
        })}
      </div>

      <div key={filter} className="mt-8 grid gap-6 md:grid-cols-2">
        {visible.map((project, i) => (
          <article
            key={project.slug}
            className="card group flex h-full animate-fade-up flex-col overflow-hidden transition-all duration-500 hover:-translate-y-1.5 hover:border-accent-400/30 hover:shadow-lift"
            style={{ animationDelay: `${Math.min(i, 7) * 70}ms` }}
          >
            <div className="relative aspect-[16/10] overflow-hidden border-b border-white/[0.07] bg-navy-800">
              <ProjectVisual project={project} index={i} />
              <div
                aria-hidden="true"
                className="pointer-events-none absolute inset-0 bg-gradient-to-t from-navy-950/45 via-transparent to-transparent"
              />
              <span className="badge absolute start-4 top-4">
                <span aria-hidden="true" className="h-1.5 w-1.5 rounded-full bg-accent-400" />
                {project.statusLabel}
              </span>
            </div>

            <div className="flex flex-1 flex-col gap-3.5 p-6 sm:p-7">
              <div>
                <p className="eyebrow">{project.kind}</p>
                <h3 className="mt-2 font-display text-2xl font-bold leading-snug tracking-tight text-white sm:text-[1.7rem]">
                  {project.name}
                </h3>
              </div>
              <p className="text-[15px] leading-relaxed text-slate-300">{project.summary}</p>

              <ul className="space-y-1 border-t border-white/[0.07] pt-3.5 text-[13px]">
                {project.evidence.map((m) => (
                  <li key={m.label} className="flex flex-wrap items-baseline gap-x-2">
                    <span className="font-mono font-bold text-accent-300" dir="ltr">
                      {m.value}
                    </span>
                    <span className="font-medium text-slate-200">{m.label}</span>
                    <span className="text-faint">· {m.basis}</span>
                  </li>
                ))}
              </ul>

              <StackChips stack={project.stack} label={labels.stackLabel} />
              <div className="mt-auto pt-2">
                <CardActions project={project} locale={locale} labels={labels} />
              </div>
            </div>
          </article>
        ))}
      </div>
    </div>
  );
}
