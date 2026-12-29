import Image from "next/image";
import Link from "next/link";
import type { Project } from "@/lib/content";
import type { Dictionary, Locale } from "@/lib/i18n";

export function MetricTiles({ project }: { project: Project }) {
  return (
    <dl className="grid grid-cols-1 gap-3 sm:grid-cols-3">
      {project.evidence.map((m) => (
        <div key={m.label} className="rounded-xl bg-paper-100 px-4 py-3">
          <dd className="font-display text-2xl font-bold text-pine-800">{m.value}</dd>
          <dt className="text-sm font-semibold text-ink">{m.label}</dt>
          <dd className="mt-0.5 text-xs leading-snug text-muted">{m.basis}</dd>
        </div>
      ))}
    </dl>
  );
}

export function StackChips({ stack, label }: { stack: string[]; label: string }) {
  return (
    <ul className="flex flex-wrap gap-2" aria-label={label} dir="ltr">
      {stack.map((s) => (
        <li
          key={s}
          className="rounded-full border border-paper-300 bg-paper-50 px-3 py-0.5 font-mono text-xs text-pine-800"
        >
          {s}
        </li>
      ))}
    </ul>
  );
}

export default function ProjectCard({
  project,
  locale,
  dict,
  featured = false,
}: {
  project: Project;
  locale: Locale;
  dict: Dictionary;
  featured?: boolean;
}) {
  return (
    <article className="overflow-hidden rounded-2xl border border-paper-200 bg-white shadow-card transition-shadow hover:shadow-lift">
      {project.screenshot && (
        <div className="border-b border-paper-200 bg-paper-100">
          <Image
            src={project.screenshot.src}
            alt={project.screenshot.alt}
            width={1440}
            height={1100}
            className={`w-full object-cover object-top ${featured ? "aspect-[16/8]" : "aspect-[16/9]"}`}
            sizes="(max-width: 768px) 100vw, 1152px"
          />
        </div>
      )}
      <div className="space-y-4 p-6 sm:p-8">
        <div>
          <p className="text-xs font-semibold uppercase tracking-widest text-amber2-700">{project.kind}</p>
          <h3 className="mt-1 font-display text-2xl font-bold text-pine-900 sm:text-3xl">{project.name}</h3>
        </div>
        <p className="leading-relaxed text-ink">{project.summary}</p>
        <MetricTiles project={project} />
        <StackChips stack={project.stack} label={dict.ui.stackLabel} />
        <div className="flex flex-wrap gap-3 pt-1">
          {project.detailPage && (
            <Link
              href={`/${locale}/projects/${project.slug}`}
              className="rounded-full bg-pine-700 px-5 py-2 text-sm font-semibold text-paper-50 transition-colors hover:bg-pine-600"
            >
              {dict.ui.caseStudy}
            </Link>
          )}
          {project.github && (
            <a
              href={project.github}
              target="_blank"
              rel="noreferrer"
              className="rounded-full border border-pine-700 px-5 py-2 text-sm font-semibold text-pine-800 transition-colors hover:bg-paper-100"
            >
              {dict.ui.viewCode}
            </a>
          )}
          {!project.github && (
            <span className="rounded-full bg-paper-100 px-5 py-2 text-sm font-medium text-muted">
              {dict.ui.inDevelopmentBadge}
            </span>
          )}
        </div>
      </div>
    </article>
  );
}
