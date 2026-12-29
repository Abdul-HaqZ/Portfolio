import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { notFound } from "next/navigation";
import { MetricTiles, StackChips } from "@/components/ProjectCard";
import { getDictionary, isLocale, locales } from "@/lib/i18n";

export function generateStaticParams() {
  return locales.flatMap((locale) =>
    getDictionary(locale)
      .projects.filter((p) => p.detailPage)
      .map((p) => ({ locale, slug: p.slug })),
  );
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ locale: string; slug: string }>;
}): Promise<Metadata> {
  const { locale, slug } = await params;
  if (!isLocale(locale)) return {};
  const dict = getDictionary(locale);
  const project = dict.projects.find((p) => p.slug === slug && p.detailPage);
  if (!project) return {};
  return {
    title: `${project.name} — ${dict.ui.caseStudy}`,
    description: project.summary,
    openGraph: {
      title: `${project.name} — ${dict.ui.caseStudy}`,
      description: project.summary,
      locale,
      images: project.screenshot
        ? [{ url: project.screenshot.src, alt: project.screenshot.alt }]
        : undefined,
    },
  };
}

export default async function ProjectPage({
  params,
}: {
  params: Promise<{ locale: string; slug: string }>;
}) {
  const { locale, slug } = await params;
  if (!isLocale(locale)) notFound();
  const dict = getDictionary(locale);
  const project = dict.projects.find((p) => p.slug === slug && p.detailPage);
  if (!project) notFound();
  const other = dict.projects.find((p) => p.detailPage && p.slug !== slug);
  const d = dict.detail;

  return (
    <article className="mx-auto max-w-site px-5 py-12 sm:px-8 sm:py-14">
      <Link href={`/${locale}#projects`} className="text-sm font-semibold text-accent-700 hover:text-navy-900">
        {d.back}
      </Link>
      <p className="eyebrow mt-8">{project.kind}</p>
      <h1 className="mt-2 font-display text-4xl font-bold tracking-tight text-navy-900 sm:text-5xl">{project.name}</h1>
      <p className="mt-4 max-w-3xl text-lg leading-relaxed">{project.summary}</p>

      {project.screenshot && (
        <figure className="card mt-10 overflow-hidden">
          <Image
            src={project.screenshot.src}
            alt={project.screenshot.alt}
            width={1440}
            height={1100}
            className="w-full"
            sizes="(max-width: 768px) 100vw, 1152px"
            priority
          />
          <figcaption className="border-t border-line px-5 py-3 text-sm text-muted">
            {project.name} {d.screenshotCaption}
          </figcaption>
        </figure>
      )}

      <section aria-labelledby="problem" className="mt-12 max-w-3xl">
        <h2 id="problem" className="font-display text-2xl font-bold tracking-tight text-navy-900">
          {d.problem}
        </h2>
        <p className="mt-3 leading-relaxed">{project.problem}</p>
      </section>

      <section aria-labelledby="evidence" className="mt-12">
        <h2 id="evidence" className="font-display text-2xl font-bold tracking-tight text-navy-900">
          {d.evidence}
        </h2>
        <div className="mt-4">
          <MetricTiles project={project} />
        </div>
        <p className="mt-3 text-sm text-muted">{d.evidenceNote}</p>
      </section>

      <section aria-labelledby="architecture" className="mt-12 max-w-3xl">
        <h2 id="architecture" className="font-display text-2xl font-bold tracking-tight text-navy-900">
          {d.architecture}
        </h2>
        <ul className="mt-4 space-y-3">
          {project.architecture.map((a) => (
            <li key={a} className="flex gap-3 leading-relaxed">
              <span aria-hidden="true" className="mt-[9px] h-1.5 w-1.5 shrink-0 rounded-full bg-accent-600" />
              <span>{a}</span>
            </li>
          ))}
        </ul>
        <div className="mt-6">
          <StackChips stack={project.stack} label={dict.ui.stackLabel} />
        </div>
      </section>

      <section
        aria-labelledby="limits"
        className="mt-12 max-w-3xl rounded-xl border border-line bg-surface p-6 sm:p-8"
      >
        <h2 id="limits" className="font-display text-2xl font-bold tracking-tight text-navy-900">
          {d.limits}
        </h2>
        <ul className="mt-3 list-disc space-y-2 ps-5 leading-relaxed">
          {project.honestLimits.map((l) => (
            <li key={l}>{l}</li>
          ))}
        </ul>
      </section>

      <div className="mt-12 flex flex-wrap gap-3">
        {project.live && (
          <a
            href={project.live}
            target="_blank"
            rel="noopener noreferrer"
            className="btn-accent px-6 py-3"
          >
            {dict.ui.liveDemo}
            <span aria-hidden="true">↗</span>
          </a>
        )}
        {project.github && (
          <a
            href={project.github}
            target="_blank"
            rel="noreferrer"
            className="btn-primary px-6 py-3"
          >
            {d.codeCta}
          </a>
        )}
        {other && (
          <Link
            href={`/${locale}/projects/${other.slug}`}
            className="btn-secondary px-6 py-3"
          >
            {d.nextFlagship}: {other.name}
          </Link>
        )}
      </div>
    </article>
  );
}
