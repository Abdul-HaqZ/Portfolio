import Image from "next/image";
import { notFound } from "next/navigation";
import HeroMouse from "@/components/HeroMouse";
import HeroCards from "@/components/HeroCards";
import Reveal from "@/components/Reveal";
import WorkGrid from "@/components/WorkGrid";
import { site } from "@/lib/content";
import { getDictionary, isLocale } from "@/lib/i18n";

function SectionHeading({
  index,
  eyebrow,
  title,
  intro,
}: {
  index: string;
  eyebrow: string;
  title: string;
  intro?: string;
}) {
  return (
    <Reveal>
      <div className="border-b border-white/[0.08] pb-4">
        <div className="flex items-baseline gap-4">
          <span className="font-mono text-sm font-bold text-accent-400" dir="ltr">
            {index}
          </span>
          <p className="eyebrow">{eyebrow}</p>
        </div>
        <h2 className="mt-2 pb-1 font-display text-3xl font-bold leading-[1.14] tracking-tight text-white sm:text-4xl">
          {title}
        </h2>
        {intro ? <p className="mt-2 max-w-2xl text-[15px] leading-relaxed text-muted">{intro}</p> : null}
      </div>
    </Reveal>
  );
}

/** Tech tags per experience entry, by index in dict.experience. */
const EXPERIENCE_TAGS: string[][] = [
  ["JavaScript", "SQL", "MCP"],
  ["Next.js", "FastAPI", "Flutter"],
  ["Digital payments"],
  ["Network ops"],
  ["Teaching"],
  ["Product", "Clients"],
];

export default async function HomePage({ params }: { params: Promise<{ locale: string }> }) {
  const { locale } = await params;
  if (!isLocale(locale)) notFound();
  const dict = getDictionary(locale);
  const s = dict.sections;

  return (
    <>
      {/* ---------- Hero ---------- */}
      <section className="relative overflow-hidden">
        <HeroMouse />
        <div
          aria-hidden="true"
          className="bg-grid absolute inset-0 [mask-image:radial-gradient(75%_65%_at_50%_0%,black,transparent)]"
        />
        <div
          aria-hidden="true"
          className="absolute -top-40 start-1/4 h-[28rem] w-[42rem] max-w-none rounded-full bg-accent-400/[0.09] blur-3xl"
        />
        <div
          aria-hidden="true"
          className="absolute -top-24 end-0 h-80 w-80 rounded-full bg-navy-600/25 blur-3xl"
        />
        <div className="relative mx-auto max-w-site px-5 pb-16 pt-16 sm:px-8 sm:pb-20 sm:pt-24">
          <div className="grid items-center gap-12 lg:grid-cols-[1.05fr_0.95fr] lg:gap-8">
          <div className="min-w-0">
          <p className="flex items-center gap-3">
            <span aria-hidden="true" className="h-px w-10 bg-accent-400" />
            <span className="eyebrow">{dict.hero.role}</span>
          </p>
          <h1 dir="ltr" className="mt-6 pb-2 text-start rtl:text-right font-display text-[clamp(2.75rem,9vw,6.75rem)] font-bold leading-[1.06] tracking-tight text-white">
            Abdul Haq
            <br />
            <span className="-mb-[0.14em] inline-block bg-gradient-to-r from-slate-100 via-slate-300 to-slate-500 bg-clip-text pb-[0.14em] pe-[0.05em] text-transparent">
              Zulfiqar
            </span>
            <span className="-ms-[0.06em] font-sans text-accent-400">.</span>
          </h1>
          <p className="mt-7 max-w-2xl text-xl leading-relaxed text-slate-300 sm:text-2xl">
            {dict.hero.introLead}{" "}
            <strong className="font-semibold text-white">{dict.hero.introStrong}</strong>
            {dict.hero.introRest ? ` ${dict.hero.introRest}` : ""}
          </p>
          <p className="mt-4 max-w-2xl leading-relaxed text-muted">{dict.hero.sub}</p>
          <div className="mt-9 flex flex-wrap gap-3">
            <a href="#projects" className="btn-primary px-7 py-3.5 text-[15px]">
              {dict.hero.ctaEvidence}
              <span aria-hidden="true" className="rtl:-scale-x-100">
                →
              </span>
            </a>
            <a
              href={site.github}
              target="_blank"
              rel="noreferrer"
              className="btn-secondary px-7 py-3.5 text-[15px]"
            >
              GitHub <span aria-hidden="true">↗</span>
            </a>
            <a
              href={site.linkedin}
              target="_blank"
              rel="noreferrer"
              className="btn-secondary px-7 py-3.5 text-[15px]"
            >
              LinkedIn <span aria-hidden="true">↗</span>
            </a>
          </div>

          </div>
          <HeroCards
            projects={dict.projects.filter((pr) =>
              ["belegpilot", "anfragepilot", "evolvemyco", "modern-rice-mills", "rana-japan-international", "medmappk"].includes(pr.slug),
            )}
            labels={{
              swipe: dict.ui.swipeCards,
              next: dict.ui.nextCard,
              prev: dict.ui.prevCard,
              openWork: dict.ui.openWork,
              liveDemo: dict.ui.liveDemo,
              liveSite: dict.ui.liveSite,
            }}
          />
          </div>

          {/* Metrics strip */}
          <Reveal className="mt-16 sm:mt-20">
            <dl className="grid grid-cols-2 gap-x-4 gap-y-8 border-y border-white/[0.08] py-8 sm:gap-x-6 lg:grid-cols-4">
              {dict.hero.stats.map((stat) => (
                <div key={stat.l} className="min-w-0 pe-1">
                  <dd
                    className="break-words font-mono text-[2rem] font-bold leading-[1.15] tracking-tight text-white sm:text-4xl"
                    dir="ltr"
                  >
                    {stat.v}
                  </dd>
                  <dt className="mt-2 break-words text-sm font-semibold leading-snug text-slate-200">{stat.l}</dt>
                  <dd className="mt-0.5 break-words text-xs leading-relaxed text-muted">{stat.b}</dd>
                </div>
              ))}
            </dl>
            <p className="mt-4 flex items-center gap-2 text-xs text-faint">
              <span aria-hidden="true" className="h-1.5 w-1.5 shrink-0 rounded-full bg-accent-400" />
              {dict.hero.evalNote}
            </p>
          </Reveal>
        </div>
      </section>

      {/* ---------- Expertise ---------- */}
      <section
        id="expertise"
        className="mx-auto max-w-site scroll-mt-28 px-5 py-12 sm:px-8 sm:py-16"
      >
        <SectionHeading index="01" eyebrow={s.expertiseEyebrow} title={s.expertiseTitle} />
        <div className="mt-7 grid gap-4 md:grid-cols-3">
          {dict.expertise.cards.map((card, i) => (
            <Reveal key={card.title} delay={i * 110} variant="drop" className="h-full">
              <article className="card group relative h-full overflow-hidden p-5 transition-all duration-500 hover:-translate-y-1 hover:border-accent-400/30 hover:shadow-lift">
                <div
                  aria-hidden="true"
                  className="absolute inset-x-0 top-0 h-px origin-left scale-x-0 bg-gradient-to-r from-accent-400 to-transparent transition-transform duration-500 group-hover:scale-x-100 rtl:origin-right"
                />
                <p
                  aria-hidden="true"
                  dir="ltr"
                  className="font-mono text-3xl font-bold tracking-tight text-white/[0.13] transition-colors duration-500 group-hover:text-accent-400/40"
                >
                  {String(i + 1).padStart(2, "0")}
                </p>
                <h3 className="mt-3 font-display text-xl font-bold leading-snug tracking-tight text-white">
                  {card.title}
                </h3>
                <p className="mt-2 text-sm leading-relaxed text-slate-300">{card.body}</p>
                <ul className="mt-4 flex flex-wrap gap-1.5" dir="ltr">
                  {card.tags.map((t) => (
                    <li key={t} className="tag">
                      {t}
                    </li>
                  ))}
                </ul>
              </article>
            </Reveal>
          ))}
        </div>
      </section>

      {/* ---------- Work ---------- */}
      <section
        id="projects"
        className="relative scroll-mt-28 border-y border-white/[0.06] bg-navy-900/40"
      >
        <div
          aria-hidden="true"
          className="absolute -top-32 end-1/4 h-72 w-[32rem] max-w-none rounded-full bg-accent-400/[0.05] blur-3xl"
        />
        <div className="relative mx-auto max-w-site px-5 py-12 sm:px-8 sm:py-16">
          <SectionHeading
            index="02"
            eyebrow={s.projectsEyebrow}
            title={s.projectsTitle}
            intro={s.projectsIntro || undefined}
          />
          <Reveal className="mt-7">
            <WorkGrid
              projects={dict.projects}
              locale={locale}
              groupLabel={s.projectsTitle}
              labels={{
                filters: s.filters,
                liveDemo: dict.ui.liveDemo,
              liveSite: dict.ui.liveSite,
                viewCode: dict.ui.viewCode,
                caseStudy: dict.ui.caseStudy,
                stackLabel: dict.ui.stackLabel,
              }}
            />
          </Reveal>
        </div>
      </section>

      {/* ---------- Currently building ---------- */}
      <section
        id="building"
        className="mx-auto max-w-site scroll-mt-28 px-5 py-12 sm:px-8 sm:py-16"
      >
        <SectionHeading
          index="03"
          eyebrow={s.buildingEyebrow}
          title={s.buildingTitle}
          intro={s.buildingIntro || undefined}
        />
        <div className="mt-7 grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
          {dict.building.map((b, i) => (
            <Reveal key={b.name} delay={i * 90} variant="drop" className="h-full">
              <article className="card h-full p-4 transition-all duration-500 hover:-translate-y-1 hover:border-accent-400/30 hover:shadow-lift">
                <div className="flex items-start justify-between gap-3">
                  <h3 className="font-display text-lg font-bold leading-snug tracking-tight text-white">
                    {b.name}
                  </h3>
                  <span className="badge shrink-0">
                    <span
                      aria-hidden="true"
                      className="h-1.5 w-1.5 animate-pulse rounded-full bg-accent-400"
                    />
                    {b.status}
                  </span>
                </div>
                <p className="mt-2 text-sm leading-relaxed text-slate-300">{b.description}</p>
              </article>
            </Reveal>
          ))}
        </div>
      </section>

      {/* ---------- Approach ---------- */}
      <section
        id="approach"
        className="mx-auto max-w-site scroll-mt-28 px-5 pb-12 sm:px-8 sm:pb-16"
      >
        <SectionHeading index="04" eyebrow={s.howEyebrow} title={s.howTitle} />
        <Reveal className="mt-7">
          <div className="grid gap-px overflow-hidden rounded-2xl border border-line bg-white/[0.06] shadow-card sm:grid-cols-2 lg:grid-cols-4">
            {dict.principles.map((p, i) => (
              <article key={p.title} className="group bg-navy-900 p-5 transition-colors duration-500 hover:bg-navy-800">
                <p className="font-mono text-sm font-bold text-accent-400" dir="ltr">
                  {String(i + 1).padStart(2, "0")}
                </p>
                <h3 className="mt-2 font-display text-base font-bold leading-snug tracking-tight text-white">
                  {p.title}
                </h3>
                <p className="mt-1.5 text-sm leading-relaxed text-muted">{p.body}</p>
              </article>
            ))}
          </div>
        </Reveal>
        <Reveal>
          <p className="mt-6 text-[15px] text-muted">
            <strong className="font-semibold text-white">{s.verifyTitle}.</strong> {s.verifyBody}{" "}
            <a
              href={site.github}
              target="_blank"
              rel="noreferrer"
              className="font-semibold text-accent-300 underline decoration-accent-400/40 underline-offset-4 transition-colors hover:text-accent-400 hover:decoration-accent-400"
              dir="ltr"
            >
              github.com/Abdul-HaqZ
            </a>
          </p>
        </Reveal>
      </section>

      {/* ---------- Skills + education ---------- */}
      <section
        id="skills"
        className="scroll-mt-28 border-y border-white/[0.06] bg-navy-900/40"
      >
        <div className="mx-auto max-w-site px-5 py-12 sm:px-8 sm:py-16">
          <SectionHeading
            index="05"
            eyebrow={s.skillsEyebrow}
            title={s.skillsTitle}
            intro={s.skillsIntro || undefined}
          />
          <div className="mt-7 grid items-start gap-4 lg:grid-cols-[1.6fr_1fr]">
            <Reveal variant="drop">
              <div className="card divide-y divide-white/[0.07]">
                {dict.skills.map((g) => (
                  <div
                    key={g.group}
                    className="grid gap-2 px-5 py-3.5 sm:grid-cols-[11rem_1fr] sm:items-center sm:gap-6"
                  >
                    <h3 className="text-sm font-semibold text-white">{g.group}</h3>
                    <ul className="flex flex-wrap gap-1.5" dir="ltr">
                      {g.items.map((item) => (
                        <li key={item} className="tag">
                          {item}
                        </li>
                      ))}
                    </ul>
                  </div>
                ))}
              </div>
            </Reveal>
            <Reveal delay={110} variant="drop">
              <div className="card relative overflow-hidden p-5">
                <div
                  aria-hidden="true"
                  className="absolute -top-16 end-0 h-40 w-40 rounded-full bg-accent-400/[0.08] blur-3xl"
                />
                <h3 className="relative font-display text-xl font-bold leading-snug tracking-tight text-white">
                  {s.educationTitle}
                </h3>
                <p className="relative mt-3 font-medium leading-relaxed text-slate-200">
                  {dict.education.degree}
                </p>
                <ul className="relative mt-5 space-y-2.5 border-t border-white/[0.07] pt-5 text-sm">
                  {dict.education.languages.map((l) => (
                    <li key={l.name} className="flex flex-wrap items-baseline justify-between gap-x-4">
                      <span className="font-semibold text-white">{l.name}</span>
                      <span className="text-muted">{l.level}</span>
                    </li>
                  ))}
                </ul>
              </div>
            </Reveal>
          </div>
        </div>
      </section>

      {/* ---------- Experience ---------- */}
      <section
        id="experience"
        className="mx-auto max-w-site scroll-mt-28 px-5 py-12 sm:px-8 sm:py-16"
      >
        <SectionHeading index="06" eyebrow={s.experienceEyebrow} title={s.experienceTitle} />
        <div className="mt-7">
          <ol className="relative ps-8 sm:ps-10">
            <span
              aria-hidden="true"
              className="absolute bottom-2 start-2 top-2 w-px bg-gradient-to-b from-accent-400/50 via-white/10 to-transparent"
            />
            {dict.experience.map((e, i) => (
              <Reveal
                as="li"
                variant="drop"
                delay={i * 90}
                key={e.title}
                className="group relative grid gap-1.5 border-b border-white/[0.06] py-4 first:pt-0 last:border-b-0 last:pb-0 sm:grid-cols-[10rem_1fr] sm:gap-8"
              >
                <span
                  aria-hidden="true"
                  className="absolute -start-[30px] top-1.5 h-[13px] w-[13px] rounded-full border-[3px] border-navy-950 bg-accent-400 shadow-[0_0_0_3px_rgba(45,212,191,0.25)] transition-transform duration-300 group-hover:scale-125 sm:-start-[38px] sm:top-1.5"
                />
                <p className="font-mono text-[13px] font-semibold uppercase tracking-wide text-accent-300">
                  {e.period}
                </p>
                <div>
                  <h3 className="font-display text-lg font-bold leading-snug tracking-tight text-white transition-colors group-hover:text-accent-300 sm:text-xl">
                    {e.title}
                  </h3>
                  <p className="mt-1 max-w-2xl text-sm leading-relaxed text-muted">{e.body}</p>
                  {EXPERIENCE_TAGS[i] ? (
                    <ul className="mt-2 flex flex-wrap gap-1.5" dir="ltr">
                      {EXPERIENCE_TAGS[i].map((t) => (
                        <li key={t} className="tag">
                          {t}
                        </li>
                      ))}
                    </ul>
                  ) : null}
                </div>
              </Reveal>
            ))}
          </ol>
        </div>
      </section>

      {/* ---------- Personal initiatives ---------- */}
      <section
        id="initiatives"
        className="relative scroll-mt-28 overflow-hidden border-y border-white/[0.06] bg-navy-900/40"
      >
        <div
          aria-hidden="true"
          className="absolute -top-32 start-1/4 h-72 w-[32rem] max-w-none rounded-full bg-accent-400/[0.05] blur-3xl"
        />
        <div className="relative mx-auto max-w-site px-5 py-12 sm:px-8 sm:py-16">
          <SectionHeading
            index="07"
            eyebrow={s.initiativesEyebrow}
            title={s.initiativesTitle}
            intro={s.initiativesIntro}
          />
          <div className="mt-7 grid gap-4 md:grid-cols-3">
            {dict.initiatives.map((ch, i) => (
              <Reveal key={ch.name} delay={i * 110} variant="drop" className="h-full">
                <article
                  className={`card group relative flex h-full flex-col overflow-hidden p-5 transition-all duration-500 hover:-translate-y-1 hover:shadow-lift ${
                    ch.href
                      ? "hover:border-accent-400/30"
                      : "border-dashed opacity-90 hover:border-white/25"
                  }`}
                >
                  {ch.image ? (
                    <a href={ch.extraHref} target="_blank" rel="noreferrer" className="-mx-5 -mt-5 mb-4 block overflow-hidden border-b border-white/[0.07]" aria-label={ch.extraCta}>
                      <span className="relative block aspect-[16/9]">
                        <Image src={ch.image} alt="" fill sizes="(max-width: 768px) 100vw, 400px" className="object-cover object-top transition-transform duration-700 ease-out group-hover:scale-[1.05]" />
                      </span>
                    </a>
                  ) : null}
                  <div
                    aria-hidden="true"
                    className="absolute inset-x-0 top-0 h-px origin-left scale-x-0 bg-gradient-to-r from-accent-400 to-transparent transition-transform duration-500 group-hover:scale-x-100 rtl:origin-right"
                  />
                  <div className="flex flex-wrap items-center justify-between gap-3">
                    <span
                      aria-hidden="true"
                      className={`flex h-9 w-9 shrink-0 items-center justify-center rounded-full border ${
                        ch.href
                          ? "border-accent-400/40 bg-accent-400/10 text-accent-300"
                          : "border-white/15 bg-white/[0.04] text-muted"
                      }`}
                    >
                      <svg
                        viewBox="0 0 24 24"
                        className="ms-0.5 h-4 w-4 fill-current rtl:-scale-x-100"
                        aria-hidden="true"
                      >
                        <path d="M8 5.5v13l11-6.5z" />
                      </svg>
                    </span>
                    <ul className="flex flex-wrap gap-1.5">
                      {ch.chips.map((chip) => (
                        <li key={chip} className="badge">
                          {chip}
                        </li>
                      ))}
                    </ul>
                  </div>
                  <h3 className="mt-4 break-words font-display text-xl font-bold leading-snug tracking-tight text-white">
                    {ch.name}
                  </h3>
                  <p className="mt-1.5 text-sm font-semibold text-accent-300">
                    <span dir="ltr" className="inline-block">
                      {ch.handle}
                    </span>
                  </p>
                  <p className="mt-2 text-sm leading-relaxed text-slate-300">{ch.body}</p>
                  <p className="mt-3 font-mono text-[11px] font-semibold uppercase leading-relaxed tracking-wider text-faint">
                    {ch.meta}
                  </p>
                  {ch.note ? <p className="mt-3 text-xs leading-relaxed text-faint">{ch.note}</p> : null}
                  {ch.href ? (
                    <div className="mt-auto flex flex-wrap items-center gap-x-4 gap-y-2 pt-4">
                      <a
                        href={ch.href}
                        target="_blank"
                        rel="noreferrer"
                        className="btn-secondary px-4 py-2 text-sm"
                      >
                        {ch.cta} <span aria-hidden="true">↗</span>
                      </a>
                      {ch.extraHref ? (
                        <a
                          href={ch.extraHref}
                          target="_blank"
                          rel="noreferrer"
                          className="text-sm font-semibold text-accent-300 underline decoration-accent-400/40 underline-offset-4 transition-colors hover:text-accent-400 hover:decoration-accent-400"
                        >
                          {ch.extraCta} <span aria-hidden="true">↗</span>
                        </a>
                      ) : null}
                    </div>
                  ) : null}
                </article>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      {/* ---------- Contact ---------- */}
      <section id="contact" className="mx-auto max-w-site scroll-mt-28 px-5 pt-16 pb-20 sm:px-8 sm:pt-24 sm:pb-28">
        <Reveal variant="drop">
          <div className="relative overflow-hidden rounded-3xl border border-accent-400/20 bg-gradient-to-br from-navy-800 via-navy-900 to-navy-950 p-6 shadow-lift sm:p-10 lg:p-12">
            <div
              aria-hidden="true"
              className="bg-grid absolute inset-0 opacity-60 [mask-image:radial-gradient(60%_80%_at_85%_0%,black,transparent)]"
            />
            <div
              aria-hidden="true"
              className="absolute -top-24 end-10 h-64 w-64 rounded-full bg-accent-400/[0.12] blur-3xl"
            />
            <div className="relative">
              <p className="eyebrow">{s.contactEyebrow}</p>
              <h2 className="mt-2 pb-1 font-display text-3xl font-bold leading-[1.14] tracking-tight text-white sm:text-6xl">
                {s.contactTitle}
                <span className="text-accent-400">.</span>
              </h2>
              <p className="mt-4 max-w-xl text-lg leading-relaxed text-slate-300">{s.contactBody}</p>
              <div className="mt-9 flex flex-wrap gap-3">
                <a href={`mailto:${site.email}`} className="btn-primary px-7 py-3.5 text-[15px]">
                  {s.contactEmail}
                  <span dir="ltr" className="break-all font-mono text-[13px]">
                    {site.email}
                  </span>
                </a>
                <a
                  href={site.linkedin}
                  target="_blank"
                  rel="noreferrer"
                  className="btn-secondary px-7 py-3.5 text-[15px]"
                >
                  LinkedIn <span aria-hidden="true">↗</span>
                </a>
                <a
                  href={site.github}
                  target="_blank"
                  rel="noreferrer"
                  className="btn-secondary px-7 py-3.5 text-[15px]"
                >
                  GitHub <span aria-hidden="true">↗</span>
                </a>
              </div>
            </div>
          </div>
        </Reveal>
      </section>
    </>
  );
}
