import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { notFound } from "next/navigation";
import { MetricTiles, StackChips } from "@/components/ProjectCard";
import Reveal from "@/components/Reveal";
import { site } from "@/lib/content";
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
  const base = site.url.replace(/\/$/, "");
  return {
    title: `${project.name} — ${dict.ui.caseStudy}`,
    description: project.summary,
    alternates: {
      canonical: `${base}/${locale}/projects/${project.slug}`,
      languages: {
        ...Object.fromEntries(
          locales.map((l) => [l, `${base}/${l}/projects/${project.slug}`]),
        ),
        "x-default": `${base}/en/projects/${project.slug}`,
      },
    },
    openGraph: {
      title: `${project.name} — ${dict.ui.caseStudy}`,
      description: project.summary,
      locale,
      images: project.screenshot
        ? [{ url: project.screenshot.src, alt: project.screenshot.alt }]
        : undefined,
    },
    twitter: {
      card: "summary_large_image",
      title: `${project.name} — ${dict.ui.caseStudy}`,
      description: project.summary,
      images: project.screenshot ? [project.screenshot.src] : ["/og.png"],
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
    <article className="relative overflow-hidden">
      <div
        aria-hidden="true"
        className="bg-grid absolute inset-x-0 top-0 h-[32rem] [mask-image:radial-gradient(70%_70%_at_50%_0%,black,transparent)]"
      />
      <div
        aria-hidden="true"
        className="absolute -top-32 start-1/3 h-80 w-[36rem] max-w-none rounded-full bg-accent-400/[0.07] blur-3xl"
      />
      <div className="relative mx-auto max-w-site px-5 py-12 sm:px-8 sm:py-16">
        <Link
          href={`/${locale}#projects`}
          className="text-sm font-semibold text-accent-300 transition-colors hover:text-white"
        >
          {d.back}
        </Link>

        <div className="mt-10 flex flex-wrap items-center gap-3">
          <p className="eyebrow">{project.kind}</p>
          <span className="badge">
            <span aria-hidden="true" className="h-1.5 w-1.5 rounded-full bg-accent-400" />
            {project.statusLabel}
          </span>
        </div>
        <h1 className="mt-4 font-display text-[clamp(2.4rem,7vw,4.75rem)] font-bold leading-[1.12] pb-1 tracking-tight text-white">
          {project.name}
          <span className="text-accent-400">.</span>
        </h1>
        <p className="mt-5 max-w-3xl text-lg leading-relaxed text-slate-300 sm:text-xl">
          {project.summary}
        </p>
        <div className="mt-7 flex flex-wrap gap-3">
          {project.live && (
            <a
              href={project.live}
              target="_blank"
              rel="noopener noreferrer"
              className="btn-primary"
            >
              {project.status === "flagship" ? dict.ui.liveDemo : dict.ui.liveSite}
              <span aria-hidden="true">↗</span>
            </a>
          )}
          {project.github && (
            <a href={project.github} target="_blank" rel="noreferrer" className="btn-secondary">
              {d.codeCta}
              <span aria-hidden="true">↗</span>
            </a>
          )}
        </div>

        {project.screenshot && (
          <Reveal className="mt-12">
            <figure className="card overflow-hidden">
              <div className="overflow-hidden">
                <Image
                  src={project.screenshot.src}
                  alt={project.screenshot.alt}
                  width={1440}
                  height={1000}
                  className="w-full"
                  sizes="(max-width: 768px) 100vw, 1248px"
                  priority
                />
              </div>
              <figcaption className="border-t border-white/[0.07] px-5 py-3.5 text-sm text-muted">
                {project.name} {project.status === "flagship" ? d.screenshotCaption : d.liveCaption}
              </figcaption>
            </figure>
          </Reveal>
        )}

        <Reveal>
          <section aria-labelledby="problem" className="mt-16 max-w-3xl">
            <h2
              id="problem"
              className="font-display text-3xl font-bold leading-snug tracking-tight text-white"
            >
              {d.problem}
            </h2>
            <p className="mt-4 text-lg leading-relaxed text-slate-300">{project.problem}</p>
          </section>
        </Reveal>

        <Reveal>
          <section aria-labelledby="evidence" className="mt-16">
            <h2
              id="evidence"
              className="font-display text-3xl font-bold leading-snug tracking-tight text-white"
            >
              {d.evidence}
            </h2>
            <div className="mt-5">
              <MetricTiles project={project} />
            </div>
            <p className="mt-4 flex items-center gap-2 text-sm text-faint">
              <span aria-hidden="true" className="h-1.5 w-1.5 shrink-0 rounded-full bg-accent-400" />
              {project.status === "flagship" ? d.evidenceNote : d.evidenceNoteLive}
            </p>
          </section>
        </Reveal>

        <Reveal>
          <section aria-labelledby="architecture" className="mt-16 max-w-3xl">
            <h2
              id="architecture"
              className="font-display text-3xl font-bold leading-snug tracking-tight text-white"
            >
              {d.architecture}
            </h2>
            <ol className="mt-6 space-y-4">
              {project.architecture.map((a, i) => (
                <li key={a} className="flex gap-4 leading-relaxed text-slate-300">
                  <span
                    aria-hidden="true"
                    dir="ltr"
                    className="mt-0.5 shrink-0 font-mono text-sm font-bold text-accent-400"
                  >
                    {String(i + 1).padStart(2, "0")}
                  </span>
                  <span>{a}</span>
                </li>
              ))}
            </ol>
            <div className="mt-7">
              <StackChips stack={project.stack} label={dict.ui.stackLabel} />
            </div>
          </section>
        </Reveal>

        <Reveal>
          <section
            aria-labelledby="limits"
            className="mt-16 max-w-3xl rounded-2xl border border-accent-400/20 bg-navy-900/80 p-7 shadow-card sm:p-8"
          >
            <h2
              id="limits"
              className="font-display text-2xl font-bold leading-snug tracking-tight text-white"
            >
              {d.limits}
            </h2>
            <ul className="mt-4 list-disc space-y-2.5 ps-5 leading-relaxed text-slate-300 marker:text-accent-400">
              {project.honestLimits.map((l) => (
                <li key={l}>{l}</li>
              ))}
            </ul>
          </section>
        </Reveal>

        <div className="mt-14 flex flex-wrap gap-3 border-t border-white/[0.08] pt-10">
          {project.live && (
            <a
              href={project.live}
              target="_blank"
              rel="noopener noreferrer"
              className="btn-primary px-7 py-3.5"
            >
              {project.status === "flagship" ? dict.ui.liveDemo : dict.ui.liveSite}
              <span aria-hidden="true">↗</span>
            </a>
          )}
          {project.github && (
            <a
              href={project.github}
              target="_blank"
              rel="noreferrer"
              className="btn-secondary px-7 py-3.5"
            >
              {d.codeCta}
            </a>
          )}
          {other && (
            <Link href={`/${locale}/projects/${other.slug}`} className="btn-secondary px-7 py-3.5">
              {d.nextFlagship}: {other.name}
              <span aria-hidden="true" className="text-accent-400 rtl:-scale-x-100">
                →
              </span>
            </Link>
          )}
        </div>
      </div>
    </article>
  );
}
