import Image from "next/image";
import Link from "next/link";
import type { Project } from "@/lib/content";
import type { Dictionary, Locale } from "@/lib/i18n";

export function MetricTiles({ project }: { project: Project }) {
  return (
    <dl className="grid grid-cols-1 divide-y divide-line rounded-lg border border-line bg-surface sm:grid-cols-3 sm:divide-x sm:divide-y-0 rtl:sm:divide-x-reverse">
      {project.evidence.map((m) => (
        <div key={m.label} className="px-4 py-3">
          <dd className="font-mono text-xl font-bold tracking-tight text-navy-900">{m.value}</dd>
          <dt className="text-[13px] font-semibold text-ink">{m.label}</dt>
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

function CardActions({
  project,
  locale,
  dict,
}: {
  project: Project;
  locale: Locale;
  dict: Dictionary;
}) {
  return (
    <div className="flex flex-wrap items-center gap-2.5">
      {project.live && (
        <a href={project.live} target="_blank" rel="noopener noreferrer" className="btn-accent">
          {dict.ui.liveDemo}
          <span aria-hidden="true">↗</span>
        </a>
      )}
      {project.detailPage && (
        <Link href={`/${locale}/projects/${project.slug}`} className="btn-primary">
          {dict.ui.caseStudy}
          <span aria-hidden="true" className="rtl:-scale-x-100">→</span>
        </Link>
      )}
      {project.github && (
        <a href={project.github} target="_blank" rel="noreferrer" className="btn-secondary">
          {dict.ui.viewCode}
          <span aria-hidden="true">↗</span>
        </a>
      )}
    </div>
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
  if (featured) {
    return (
      <article className="card overflow-hidden transition-shadow hover:shadow-lift lg:grid lg:grid-cols-2">
        {project.screenshot && (
          <div className="border-b border-line bg-surface lg:border-b-0 lg:border-e">
            <Image
              src={project.screenshot.src}
              alt={project.screenshot.alt}
              width={1440}
              height={1100}
              className="aspect-[16/10] h-full w-full object-cover object-top lg:aspect-auto"
              sizes="(max-width: 1024px) 100vw, 576px"
            />
          </div>
        )}
        <div className="flex flex-col gap-4 p-6 sm:p-8">
          <div>
            <div className="flex flex-wrap items-center gap-2.5">
              <p className="eyebrow">{project.kind}</p>
              <span className="rounded-md bg-surface px-2 py-0.5 font-mono text-[11px] font-semibold uppercase tracking-wider text-accent-700">
                {project.statusLabel}
              </span>
            </div>
            <h3 className="mt-1.5 font-display text-2xl font-bold tracking-tight text-navy-900">{project.name}</h3>
          </div>
          <p className="leading-relaxed text-ink">{project.summary}</p>
          <MetricTiles project={project} />
          <StackChips stack={project.stack} label={dict.ui.stackLabel} />
          <div className="mt-auto pt-1">
            <CardActions project={project} locale={locale} dict={dict} />
          </div>
        </div>
      </article>
    );
  }

  return (
    <article className="card flex h-full flex-col overflow-hidden transition-shadow hover:shadow-lift">
      {project.screenshot && (
        <div className="border-b border-line bg-surface">
          <Image
            src={project.screenshot.src}
            alt={project.screenshot.alt}
            width={1440}
            height={1100}
            className="aspect-[16/8] w-full object-cover object-top"
            sizes="(max-width: 1024px) 100vw, 576px"
          />
        </div>
      )}
      <div className="flex flex-1 flex-col gap-3.5 p-6">
        <div>
          <div className="flex flex-wrap items-center gap-2.5">
            <p className="eyebrow">{project.kind}</p>
            <span className="rounded-md bg-surface px-2 py-0.5 font-mono text-[11px] font-semibold uppercase tracking-wider text-accent-700">
              {project.statusLabel}
            </span>
          </div>
          <h3 className="mt-1.5 font-display text-xl font-bold tracking-tight text-navy-900">{project.name}</h3>
        </div>
        <p className="text-[15px] leading-relaxed text-ink">{project.summary}</p>
        <p className="text-[13px] text-muted">
          {project.evidence.map((m) => `${m.value} ${m.label}`).join("  ·  ")}
        </p>
        <StackChips stack={project.stack} label={dict.ui.stackLabel} />
        <div className="mt-auto pt-2">
          <CardActions project={project} locale={locale} dict={dict} />
        </div>
      </div>
    </article>
  );
}
