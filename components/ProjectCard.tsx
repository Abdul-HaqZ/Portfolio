import Image from "next/image";
import Link from "next/link";
import type { Project } from "@/lib/content";
import type { Dictionary, Locale } from "@/lib/i18n";

export function MetricTiles({ project }: { project: Project }) {
  return (
    <dl className="grid grid-cols-1 divide-y divide-white/[0.07] rounded-2xl border border-line bg-navy-900/80 shadow-card sm:grid-cols-3 sm:divide-x sm:divide-y-0 rtl:sm:divide-x-reverse">
      {project.evidence.map((m) => (
        <div key={m.label} className="px-4 py-3.5">
          <dd className="break-words font-mono text-2xl font-bold leading-[1.15] tracking-tight text-white" dir="ltr">
            {m.value}
          </dd>
          <dt className="mt-1 text-sm font-semibold text-slate-200">{m.label}</dt>
          <dd className="text-xs text-muted">{m.basis}</dd>
        </div>
      ))}
    </dl>
  );
}

export function StackChips({ stack, label }: { stack: string[]; label: string }) {
  return (
    <ul className="flex flex-wrap gap-1.5" aria-label={label} dir="ltr">
      {stack.map((s) => (
        <li key={s} className="tag">
          {s}
        </li>
      ))}
    </ul>
  );
}

/** Elegant fallback visual when a project has no screenshot:
 *  navy/teal gradient, grid texture, large monogram. */
export function ProjectVisual({
  project,
  index = 0,
  sizes = "(max-width: 1024px) 100vw, 620px",
}: {
  project: Project;
  index?: number;
  sizes?: string;
}) {
  if (project.screenshot) {
    return (
      <Image
        src={project.screenshot.src}
        alt={project.screenshot.alt}
        width={1440}
        height={1100}
        className="h-full w-full object-cover object-top transition-transform duration-700 ease-out group-hover:scale-[1.06]"
        sizes={sizes}
      />
    );
  }
  const monogram = project.name
    .replace(/&/g, " ")
    .split(/\s+/)
    .filter(Boolean)
    .slice(0, 2)
    .map((w) => w[0])
    .join("")
    .toUpperCase();
  const gradients = [
    "radial-gradient(120% 140% at 15% 0%, rgba(45,212,191,0.22) 0%, rgba(10,15,28,0) 55%), linear-gradient(140deg,#0E1B33 0%,#05080F 100%)",
    "radial-gradient(120% 140% at 85% 10%, rgba(45,212,191,0.16) 0%, rgba(10,15,28,0) 55%), linear-gradient(210deg,#0C1830 0%,#05080F 100%)",
    "radial-gradient(130% 150% at 50% 110%, rgba(45,212,191,0.18) 0%, rgba(10,15,28,0) 60%), linear-gradient(160deg,#0A1428 0%,#05080F 100%)",
  ];
  return (
    <div
      aria-hidden="true"
      className="relative flex h-full w-full items-center justify-center overflow-hidden"
      style={{ background: gradients[index % gradients.length] }}
    >
      <div className="bg-grid absolute inset-0 opacity-70 [mask-image:radial-gradient(70%_70%_at_50%_50%,black,transparent)]" />
      <span
        dir="ltr"
        className="relative font-mono text-5xl font-bold tracking-tight text-white/90 transition-transform duration-700 ease-out group-hover:scale-105 sm:text-6xl"
      >
        {monogram}
        <span className="text-accent-400">.</span>
      </span>
    </div>
  );
}

export function CardActions({
  project,
  locale,
  labels,
}: {
  project: Project;
  locale: Locale;
  labels: { liveDemo: string; liveSite: string; viewCode: string; caseStudy: string };
}) {
  return (
    <div className="flex flex-wrap items-center gap-x-4 gap-y-2">
      {project.live && (
        <a
          href={project.live}
          target="_blank"
          rel="noopener noreferrer"
          className="inline-flex items-center gap-1.5 rounded-full bg-accent-400 px-3.5 py-1.5 text-[13px] font-semibold text-navy-950 transition-all duration-300 hover:bg-accent-300 hover:shadow-glow"
        >
          {project.status === "flagship" ? labels.liveDemo : labels.liveSite}
          <span aria-hidden="true">↗</span>
        </a>
      )}
      {project.detailPage && (
        <Link
          href={`/${locale}/projects/${project.slug}`}
          className="group/link inline-flex items-center gap-1.5 text-sm font-semibold text-white transition-colors hover:text-accent-300"
        >
          {labels.caseStudy}
          <span
            aria-hidden="true"
            className="text-accent-400 transition-transform duration-300 group-hover/link:translate-x-0.5 rtl:-scale-x-100 rtl:group-hover/link:-translate-x-0.5"
          >
            →
          </span>
        </Link>
      )}
      {project.github && (
        <a
          href={project.github}
          target="_blank"
          rel="noreferrer"
          className="inline-flex items-center gap-1.5 text-sm font-semibold text-slate-300 transition-colors hover:text-white"
        >
          {labels.viewCode}
          <span aria-hidden="true" className="text-faint">
            ↗
          </span>
        </a>
      )}
    </div>
  );
}

export default function ProjectCard({
  project,
  locale,
  dict,
  index = 0,
}: {
  project: Project;
  locale: Locale;
  dict: Dictionary;
  index?: number;
}) {
  return (
    <article className="card group flex h-full flex-col overflow-hidden transition-all duration-500 hover:-translate-y-1.5 hover:border-accent-400/30 hover:shadow-lift">
      <div className="relative aspect-[16/9] overflow-hidden border-b border-white/[0.07] bg-navy-800">
        <ProjectVisual project={project} index={index} />
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-0 bg-gradient-to-t from-navy-950/45 via-transparent to-transparent"
        />
        <span className="badge absolute bottom-3 start-3">
          <span aria-hidden="true" className="h-1.5 w-1.5 rounded-full bg-accent-400" />
          {project.statusLabel}
        </span>
      </div>
      <div className="flex flex-1 flex-col gap-2.5 p-4 sm:p-5">
        <div>
          <p className="eyebrow">{project.kind}</p>
          <h3 className="mt-1.5 font-display text-xl font-bold leading-snug tracking-tight text-white">{project.name}</h3>
        </div>
        <p className="line-clamp-2 text-sm leading-relaxed text-slate-300">{project.summary}</p>
        <ul className="space-y-0.5 border-t border-white/[0.07] pt-2.5 text-xs leading-relaxed">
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
        <StackChips stack={project.stack} label={dict.ui.stackLabel} />
        <div className="mt-auto pt-2">
          <CardActions project={project} locale={locale} labels={dict.ui} />
        </div>
      </div>
    </article>
  );
}
