import { notFound } from "next/navigation";
import ProjectCard from "@/components/ProjectCard";
import { site } from "@/lib/content";
import { getDictionary, isLocale } from "@/lib/i18n";

function SectionHeading({
  eyebrow,
  title,
  intro,
}: {
  eyebrow: string;
  title: string;
  intro?: string;
}) {
  return (
    <div className="max-w-3xl">
      <p className="text-xs font-semibold uppercase tracking-widest text-amber2-700">{eyebrow}</p>
      <h2 className="mt-2 font-display text-3xl font-bold text-pine-900 sm:text-4xl">{title}</h2>
      {intro && <p className="mt-3 leading-relaxed text-muted">{intro}</p>}
    </div>
  );
}

export default async function HomePage({ params }: { params: Promise<{ locale: string }> }) {
  const { locale } = await params;
  if (!isLocale(locale)) notFound();
  const dict = getDictionary(locale);
  const s = dict.sections;
  const flagships = dict.projects.filter((p) => p.status === "flagship");
  const rest = dict.projects.filter((p) => p.status !== "flagship");

  return (
    <>
      {/* ---------- Hero ---------- */}
      <section className="dot-texture border-b border-paper-200">
        <div className="mx-auto max-w-site px-5 pb-16 pt-14 sm:px-8 sm:pt-20">
          <p className="inline-flex flex-wrap items-center gap-2 rounded-full border border-paper-300 bg-paper-100 px-4 py-1.5 text-sm font-medium text-pine-800">
            <span aria-hidden="true">🇩🇪</span> {dict.hero.badge}
          </p>
          <h1 className="mt-6 max-w-4xl font-display text-4xl font-bold leading-tight text-pine-900 sm:text-6xl">
            Abdul Haq Zulfiqar
          </h1>
          <p className="mt-3 text-lg font-semibold text-pine-700 sm:text-xl">{dict.hero.role}</p>
          <p className="mt-5 max-w-3xl text-lg leading-relaxed text-ink">
            {dict.hero.introLead} <strong>{dict.hero.introStrong}</strong> {dict.hero.introRest}
          </p>
          <p className="mt-4 max-w-3xl leading-relaxed text-muted">{dict.hero.sub}</p>
          <div className="mt-8 flex flex-wrap gap-3">
            <a
              href="#projects"
              className="rounded-full bg-pine-700 px-6 py-3 font-semibold text-paper-50 transition-colors hover:bg-pine-600"
            >
              {dict.hero.ctaEvidence}
            </a>
            <a
              href={site.github}
              target="_blank"
              rel="noreferrer"
              className="rounded-full border border-pine-700 px-6 py-3 font-semibold text-pine-800 transition-colors hover:bg-paper-100"
            >
              GitHub
            </a>
            <a
              href={site.linkedin}
              target="_blank"
              rel="noreferrer"
              className="rounded-full border border-pine-700 px-6 py-3 font-semibold text-pine-800 transition-colors hover:bg-paper-100"
            >
              LinkedIn
            </a>
            <a
              href={`mailto:${site.email}`}
              className="rounded-full border border-paper-300 bg-white px-6 py-3 font-semibold text-pine-800 transition-colors hover:bg-paper-100"
              dir="ltr"
            >
              {site.email}
            </a>
          </div>

          <dl className="mt-12 grid grid-cols-2 gap-4 lg:grid-cols-4">
            {dict.hero.stats.map((stat) => (
              <div key={stat.l} className="rounded-2xl border border-paper-200 bg-white p-5 shadow-card">
                <dd className="font-display text-3xl font-bold text-pine-800">{stat.v}</dd>
                <dt className="mt-1 text-sm font-semibold">{stat.l}</dt>
                <dd className="text-xs text-muted">{stat.b}</dd>
              </div>
            ))}
          </dl>
          <p className="mt-3 text-xs text-muted">{dict.hero.evalNote}</p>
        </div>
      </section>

      {/* ---------- Flagships ---------- */}
      <section id="projects" className="mx-auto max-w-site scroll-mt-20 px-5 py-16 sm:px-8">
        <SectionHeading eyebrow={s.projectsEyebrow} title={s.projectsTitle} intro={s.projectsIntro} />
        <div className="mt-10 space-y-10">
          {flagships.map((p) => (
            <ProjectCard key={p.slug} project={p} locale={locale} dict={dict} featured />
          ))}
        </div>

        <h3 className="mt-16 font-display text-2xl font-bold text-pine-900">{s.clientTitle}</h3>
        <div className="mt-8 grid gap-8 lg:grid-cols-2">
          {rest.map((p) => (
            <ProjectCard key={p.slug} project={p} locale={locale} dict={dict} />
          ))}
        </div>
      </section>

      {/* ---------- Currently building ---------- */}
      <section id="building" className="scroll-mt-20 border-y border-paper-200 bg-paper-100">
        <div className="mx-auto max-w-site px-5 py-16 sm:px-8">
          <SectionHeading eyebrow={s.buildingEyebrow} title={s.buildingTitle} intro={s.buildingIntro} />
          <div className="mt-10 grid gap-8 md:grid-cols-2">
            {dict.building.map((b) => (
              <article key={b.name} className="rounded-2xl border border-dashed border-paper-300 bg-paper-50 p-6 sm:p-8">
                <p className="text-xs font-semibold uppercase tracking-widest text-amber2-700">{s.buildingBadge}</p>
                <h3 className="mt-1 font-display text-2xl font-bold text-pine-900">{b.name}</h3>
                <p className="mt-3 leading-relaxed text-ink">{b.description}</p>
              </article>
            ))}
          </div>
        </div>
      </section>

      {/* ---------- How I build ---------- */}
      <section id="how-i-build" className="dot-texture-dark scroll-mt-20 bg-pine-900 text-paper-50">
        <div className="mx-auto max-w-site px-5 py-16 sm:px-8">
          <p className="text-xs font-semibold uppercase tracking-widest text-amber2-500">{s.howEyebrow}</p>
          <h2 className="mt-2 max-w-3xl font-display text-3xl font-bold sm:text-4xl">{s.howTitle}</h2>
          <div className="mt-10 grid gap-6 md:grid-cols-2 lg:grid-cols-3">
            {dict.principles.map((p, i) => (
              <article key={p.title} className="rounded-2xl bg-pine-800 p-6">
                <p className="font-mono text-sm text-amber2-500">{String(i + 1).padStart(2, "0")}</p>
                <h3 className="mt-2 font-display text-xl font-bold">{p.title}</h3>
                <p className="mt-2 leading-relaxed text-paper-200">{p.body}</p>
              </article>
            ))}
            <article className="rounded-2xl border border-dashed border-pine-500 p-6">
              <h3 className="font-display text-xl font-bold">{s.verifyTitle}</h3>
              <p className="mt-2 leading-relaxed text-paper-200">{s.verifyBody}</p>
              <a
                href={site.github}
                target="_blank"
                rel="noreferrer"
                className="mt-4 inline-block rounded-full bg-paper-50 px-5 py-2 text-sm font-semibold text-pine-900 transition-colors hover:bg-paper-200"
                dir="ltr"
              >
                github.com/Abdul-HaqZ
              </a>
            </article>
          </div>
        </div>
      </section>

      {/* ---------- Skills ---------- */}
      <section id="skills" className="mx-auto max-w-site scroll-mt-20 px-5 py-16 sm:px-8">
        <SectionHeading eyebrow={s.skillsEyebrow} title={s.skillsTitle} intro={s.skillsIntro} />
        <div className="mt-10 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
          {dict.skills.map((g) => (
            <div key={g.group} className="rounded-2xl border border-paper-200 bg-white p-6 shadow-card">
              <h3 className="font-display text-lg font-bold text-pine-900">{g.group}</h3>
              <ul className="mt-3 flex flex-wrap gap-2">
                {g.items.map((item) => (
                  <li key={item} className="rounded-full bg-paper-100 px-3 py-1 text-sm font-medium text-pine-800">
                    {item}
                  </li>
                ))}
              </ul>
            </div>
          ))}
          <div className="rounded-2xl border border-paper-200 bg-paper-100 p-6">
            <h3 className="font-display text-lg font-bold text-pine-900">{s.educationTitle}</h3>
            <p className="mt-3 font-medium">{dict.education.degree}</p>
            <ul className="mt-3 space-y-1.5 text-sm">
              {dict.education.languages.map((l) => (
                <li key={l.name} className="flex flex-wrap justify-between gap-2">
                  <span className="font-semibold">{l.name}</span>
                  <span className="text-muted">{l.level}</span>
                </li>
              ))}
            </ul>
          </div>
        </div>
      </section>

      {/* ---------- Experience ---------- */}
      <section id="experience" className="scroll-mt-20 border-y border-paper-200 bg-paper-100">
        <div className="mx-auto max-w-site px-5 py-16 sm:px-8">
          <SectionHeading eyebrow={s.experienceEyebrow} title={s.experienceTitle} />
          <ol className="mt-10 space-y-0">
            {dict.experience.map((e) => (
              <li
                key={e.title}
                className="grid gap-2 border-b border-paper-200 py-6 first:pt-0 last:border-b-0 sm:grid-cols-[10rem_1fr] sm:gap-8"
              >
                <p className="font-mono text-sm font-semibold uppercase tracking-wide text-amber2-700">
                  {e.period}
                </p>
                <div>
                  <h3 className="font-display text-xl font-bold text-pine-900">{e.title}</h3>
                  <p className="mt-1 max-w-3xl leading-relaxed text-ink">{e.body}</p>
                </div>
              </li>
            ))}
          </ol>
        </div>
      </section>

      {/* ---------- Contact ---------- */}
      <section id="contact" className="mx-auto max-w-site scroll-mt-20 px-5 py-16 sm:px-8">
        <div className="dot-texture rounded-3xl border border-paper-200 bg-white p-8 shadow-card sm:p-12">
          <p className="text-xs font-semibold uppercase tracking-widest text-amber2-700">{s.contactEyebrow}</p>
          <h2 className="mt-2 max-w-3xl font-display text-3xl font-bold text-pine-900 sm:text-4xl">
            {s.contactTitle}
          </h2>
          <p className="mt-4 max-w-3xl leading-relaxed text-ink">{s.contactBody}</p>
          <div className="mt-8 flex flex-wrap gap-3">
            <a
              href={`mailto:${site.email}`}
              className="rounded-full bg-pine-700 px-6 py-3 font-semibold text-paper-50 transition-colors hover:bg-pine-600"
            >
              {s.contactEmail} <span dir="ltr">{site.email}</span>
            </a>
            <a
              href={site.linkedin}
              target="_blank"
              rel="noreferrer"
              className="rounded-full border border-pine-700 px-6 py-3 font-semibold text-pine-800 transition-colors hover:bg-paper-100"
            >
              LinkedIn
            </a>
            <a
              href={site.github}
              target="_blank"
              rel="noreferrer"
              className="rounded-full border border-pine-700 px-6 py-3 font-semibold text-pine-800 transition-colors hover:bg-paper-100"
            >
              GitHub
            </a>
          </div>
        </div>
      </section>
    </>
  );
}
