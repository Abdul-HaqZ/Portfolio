import { notFound } from "next/navigation";
import ProjectCard from "@/components/ProjectCard";
import { site } from "@/lib/content";
import { getDictionary, isLocale } from "@/lib/i18n";

function SectionHeading({
  index,
  eyebrow,
  title,
}: {
  index: string;
  eyebrow: string;
  title: string;
}) {
  return (
    <div className="flex items-baseline gap-4 border-b border-line pb-4">
      <span className="font-mono text-sm font-semibold text-accent-700" dir="ltr">
        {index}
      </span>
      <div>
        <p className="eyebrow">{eyebrow}</p>
        <h2 className="mt-1 font-display text-2xl font-bold tracking-tight text-navy-900 sm:text-3xl">{title}</h2>
      </div>
    </div>
  );
}

export default async function HomePage({ params }: { params: Promise<{ locale: string }> }) {
  const { locale } = await params;
  if (!isLocale(locale)) notFound();
  const dict = getDictionary(locale);
  const s = dict.sections;
  const flagships = dict.projects.filter((p) => p.status === "flagship");
  const clientWork = dict.projects.filter((p) => p.status === "client");
  const otherProjects = dict.projects.filter((p) => p.status === "project");

  return (
    <>
      {/* ---------- Hero ---------- */}
      <section className="border-b border-line bg-surface">
        <div className="mx-auto grid max-w-site gap-10 px-5 py-14 sm:px-8 sm:py-20 lg:grid-cols-[1.5fr_1fr] lg:items-center">
          <div>
            <p className="eyebrow">{dict.hero.role}</p>
            <h1 className="mt-3 font-display text-4xl font-bold leading-[1.08] tracking-tight text-navy-900 sm:text-6xl">
              Abdul Haq Zulfiqar
            </h1>
            <p className="mt-5 max-w-xl text-lg leading-relaxed text-ink">
              {dict.hero.introLead} <strong className="font-semibold text-navy-900">{dict.hero.introStrong}</strong>
              {dict.hero.introRest ? ` ${dict.hero.introRest}` : ""}
            </p>
            <p className="mt-3 max-w-xl leading-relaxed text-muted">{dict.hero.sub}</p>
            <div className="mt-7 flex flex-wrap gap-2.5">
              <a href="#projects" className="btn-primary">
                {dict.hero.ctaEvidence}
                <span aria-hidden="true" className="rtl:-scale-x-100">→</span>
              </a>
              <a href={site.github} target="_blank" rel="noreferrer" className="btn-secondary">
                GitHub <span aria-hidden="true">↗</span>
              </a>
              <a href={site.linkedin} target="_blank" rel="noreferrer" className="btn-secondary">
                LinkedIn <span aria-hidden="true">↗</span>
              </a>
            </div>
          </div>

          <div className="rounded-xl bg-navy-900 p-6 text-white sm:p-7">
            <dl className="grid grid-cols-2 gap-x-6 gap-y-6">
              {dict.hero.stats.map((stat) => (
                <div key={stat.l}>
                  <dd className="font-mono text-3xl font-bold tracking-tight" dir="ltr">
                    {stat.v}
                  </dd>
                  <dt className="mt-1 text-sm font-semibold">{stat.l}</dt>
                  <dd className="text-xs text-slate-300">{stat.b}</dd>
                </div>
              ))}
            </dl>
            <p className="mt-6 border-t border-white/15 pt-4 text-xs text-slate-300">{dict.hero.evalNote}</p>
          </div>
        </div>
      </section>

      {/* ---------- Work ---------- */}
      <section id="projects" className="mx-auto max-w-site scroll-mt-24 px-5 py-14 sm:px-8 sm:py-16">
        <SectionHeading index="01" eyebrow={s.projectsEyebrow} title={s.projectsTitle} />
        <div className="mt-8 space-y-6">
          {flagships.map((p) => (
            <ProjectCard key={p.slug} project={p} locale={locale} dict={dict} featured />
          ))}
        </div>

        <h3 className="mt-12 text-sm font-semibold uppercase tracking-wider text-muted">{s.clientTitle}</h3>
        <div className="mt-5 grid gap-6 md:grid-cols-2">
          {clientWork.map((p) => (
            <ProjectCard key={p.slug} project={p} locale={locale} dict={dict} />
          ))}
        </div>

        <h3 className="mt-12 text-sm font-semibold uppercase tracking-wider text-muted">{s.otherTitle}</h3>
        <div className="mt-5 grid gap-6 md:grid-cols-2 lg:grid-cols-3">
          {otherProjects.map((p) => (
            <ProjectCard key={p.slug} project={p} locale={locale} dict={dict} />
          ))}
        </div>
      </section>

      {/* ---------- Building ---------- */}
      <section id="building" className="scroll-mt-24 border-y border-line bg-surface">
        <div className="mx-auto max-w-site px-5 py-14 sm:px-8 sm:py-16">
          <SectionHeading index="02" eyebrow={s.buildingEyebrow} title={s.buildingTitle} />
          <div className="mt-8 grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
            {dict.building.map((b) => (
              <article key={b.name} className="card p-6">
                <div className="flex items-start justify-between gap-3">
                  <h3 className="font-display text-xl font-bold tracking-tight text-navy-900">{b.name}</h3>
                  <span className="shrink-0 rounded-md bg-surface px-2 py-0.5 font-mono text-[11px] font-semibold uppercase tracking-wider text-accent-700">
                    {b.status}
                  </span>
                </div>
                <p className="mt-2.5 leading-relaxed text-ink">{b.description}</p>
              </article>
            ))}
          </div>
        </div>
      </section>

      {/* ---------- Approach ---------- */}
      <section id="approach" className="mx-auto max-w-site scroll-mt-24 px-5 py-14 sm:px-8 sm:py-16">
        <SectionHeading index="03" eyebrow={s.howEyebrow} title={s.howTitle} />
        <div className="mt-8 grid gap-px overflow-hidden rounded-xl border border-line bg-line sm:grid-cols-2 lg:grid-cols-4">
          {dict.principles.map((p, i) => (
            <article key={p.title} className="bg-white p-6">
              <p className="font-mono text-sm font-semibold text-accent-700" dir="ltr">
                {String(i + 1).padStart(2, "0")}
              </p>
              <h3 className="mt-2 font-display text-lg font-bold tracking-tight text-navy-900">{p.title}</h3>
              <p className="mt-1.5 text-[15px] leading-relaxed text-muted">{p.body}</p>
            </article>
          ))}
        </div>
        <p className="mt-5 text-[15px] text-muted">
          <strong className="font-semibold text-navy-900">{s.verifyTitle}.</strong> {s.verifyBody}{" "}
          <a
            href={site.github}
            target="_blank"
            rel="noreferrer"
            className="font-semibold text-accent-700 underline decoration-accent-600/40 underline-offset-4 hover:decoration-accent-600"
            dir="ltr"
          >
            github.com/Abdul-HaqZ
          </a>
        </p>
      </section>

      {/* ---------- Skills ---------- */}
      <section id="skills" className="scroll-mt-24 border-y border-line bg-surface">
        <div className="mx-auto max-w-site px-5 py-14 sm:px-8 sm:py-16">
          <SectionHeading index="04" eyebrow={s.skillsEyebrow} title={s.skillsTitle} />
          <div className="card mt-8 divide-y divide-line">
            {dict.skills.map((g) => (
              <div key={g.group} className="grid gap-2.5 px-6 py-4 sm:grid-cols-[11rem_1fr] sm:items-center sm:gap-6">
                <h3 className="text-sm font-semibold text-navy-900">{g.group}</h3>
                <ul className="flex flex-wrap gap-1.5" dir="ltr">
                  {g.items.map((item) => (
                    <li key={item} className="tag">
                      {item}
                    </li>
                  ))}
                </ul>
              </div>
            ))}
            <div className="grid gap-2.5 px-6 py-4 sm:grid-cols-[11rem_1fr] sm:gap-6">
              <h3 className="text-sm font-semibold text-navy-900">{s.educationTitle}</h3>
              <div>
                <p className="text-[15px] font-medium text-ink">{dict.education.degree}</p>
                <ul className="mt-1.5 flex flex-wrap gap-x-5 gap-y-1 text-sm text-muted">
                  {dict.education.languages.map((l) => (
                    <li key={l.name}>
                      <span className="font-semibold text-ink">{l.name}</span> — {l.level}
                    </li>
                  ))}
                </ul>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* ---------- Experience ---------- */}
      <section id="experience" className="mx-auto max-w-site scroll-mt-24 px-5 py-14 sm:px-8 sm:py-16">
        <SectionHeading index="05" eyebrow={s.experienceEyebrow} title={s.experienceTitle} />
        <ol className="mt-4">
          {dict.experience.map((e) => (
            <li
              key={e.title}
              className="grid gap-1 border-b border-line py-5 last:border-b-0 sm:grid-cols-[9rem_1fr] sm:gap-8"
            >
              <p className="font-mono text-[13px] font-semibold uppercase tracking-wide text-accent-700">{e.period}</p>
              <div>
                <h3 className="font-display text-lg font-bold tracking-tight text-navy-900">{e.title}</h3>
                <p className="mt-0.5 text-[15px] leading-relaxed text-muted">{e.body}</p>
              </div>
            </li>
          ))}
        </ol>
      </section>

      {/* ---------- Contact ---------- */}
      <section id="contact" className="mx-auto max-w-site scroll-mt-24 px-5 pb-16 sm:px-8">
        <div className="rounded-xl bg-navy-900 p-8 text-white sm:p-10">
          <p className="font-mono text-xs font-semibold uppercase tracking-[0.18em] text-teal-300">{s.contactEyebrow}</p>
          <h2 className="mt-2 font-display text-3xl font-bold tracking-tight">{s.contactTitle}</h2>
          <p className="mt-3 max-w-xl leading-relaxed text-slate-200">{s.contactBody}</p>
          <div className="mt-7 flex flex-wrap gap-2.5">
            <a href={`mailto:${site.email}`} className="btn-accent">
              {s.contactEmail} <span dir="ltr">{site.email}</span>
            </a>
            <a
              href={site.linkedin}
              target="_blank"
              rel="noreferrer"
              className="inline-flex items-center gap-2 rounded-lg border border-white/30 px-5 py-2.5 text-sm font-semibold text-white transition-colors hover:border-white"
            >
              LinkedIn <span aria-hidden="true">↗</span>
            </a>
            <a
              href={site.github}
              target="_blank"
              rel="noreferrer"
              className="inline-flex items-center gap-2 rounded-lg border border-white/30 px-5 py-2.5 text-sm font-semibold text-white transition-colors hover:border-white"
            >
              GitHub <span aria-hidden="true">↗</span>
            </a>
          </div>
        </div>
      </section>
    </>
  );
}
