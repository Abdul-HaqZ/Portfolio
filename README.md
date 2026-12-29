# Abdul Haq Zulfiqar — Portfolio (Next.js)

Portfolio website for **Abdul Haq Zulfiqar**, Junior Application Developer · Applied AI.
Positioning: *Applied AI for German business workflows: evaluated, privacy-aware, human-approved.*
Seeking a full-time role in Germany with visa support.

Built with Next.js 15 (App Router) + React 19 + TypeScript + Tailwind CSS 3.
No external fonts, stock photos, or CDN dependencies — system font stacks and
local screenshots only, so the site makes no third-party requests.

## Languages (i18n)

Six locales with locale-prefixed routing and a header language switcher
(preserves the current page):

| Locale | URL | Direction |
|---|---|---|
| English (default) | `/en` (`/` redirects here) | LTR |
| Deutsch | `/de` | LTR |
| اردو (Urdu) | `/ur` | RTL |
| العربية (Arabic) | `/ar` | RTL |
| Italiano | `/it` | LTR |
| 中文 (Mandarin, Simplified) | `/zh` | LTR |

All user-facing content is translated per locale, including metadata,
case-study pages, and screenshot alt text. Dictionaries live in
`lib/i18n/{en,de,ur,ar,it,zh}.ts`, typed against the English source
(`Dictionary` type), so a missing string fails type-check. Routing is
`app/[locale]/...` plus `middleware.ts` redirecting unprefixed paths to
`/en/...`. Urdu/Arabic render with `lang` + `dir="rtl"` on `<html>` and
mirror cleanly; hreflang alternates are emitted in metadata and sitemap.

**Important:** site translations do not claim Abdul speaks these languages.
His stated languages remain Urdu (native), English (professional), and
German A1–early A2 improving toward B1 — in every locale, including JSON-LD.

## Sections

- **Hero** — positioning, Germany/visa line, GitHub/LinkedIn/email CTAs, evidence strip
- **Featured projects** — BelegPilot and AnfragePilot flagship cards with measured
  results, plus Modern Rice & General Mills (EvolveMyCo, in development), MedMapPk,
  AI Puzzle Solver, Featured Events Web
- **Case-study pages** — `/projects/belegpilot`, `/projects/anfragepilot`
  (problem, measured evidence, architecture & safety design, honest limits)
- **Currently building** — Prüfstand, REQ2Design v2 (labelled in development)
- **How I build** — evaluation-first, human approval gates, privacy, tests/CI, honest limits
- **Skills / Education & languages / Experience / Contact**
- SEO metadata + OpenGraph/Twitter cards, `sitemap.xml`, `robots.txt`, JSON-LD Person schema

## Honesty rules (do not break these when editing)

- Only verified facts and measured numbers. No invented stats, stars,
  testimonials, customers, or certifications.
- Evaluation numbers come from each project's own eval report on labelled
  **synthetic** data and say so wherever they appear:
  BelegPilot 92.7% noisy-set field accuracy, 4/4 planted errors caught, 21 tests;
  AnfragePilot 98.1% noisy-set field accuracy, 35 tests, prompt injection 1/1 resisted.
- German is stated as A1–early A2 (university certificate), English as
  professional working proficiency.
- No start date is stated for the Deister Software role (resumes disagree).
- Modern Rice & General Mills has no public link (repository is private);
  it is described as an EvolveMyCo platform in development.

### Updating metrics

English content lives in **`lib/content.ts`** (projects/skills/experience) and **`lib/i18n/en.ts`** (UI strings); other locales mirror it in `lib/i18n/*.ts`.
When a held-out / real-data evaluation replaces a synthetic number, update the
`value` **and** the `basis` label there; the hero strip, cards, and case-study pages all read from the dictionaries — update every locale's number and basis label.

## Run locally

```bash
npm install
npm run dev        # http://localhost:3000
npm run typecheck  # tsc --noEmit
npm run build      # production build
npm start          # serve the production build
```

Requires Node ≥ 20.

## Deploy to Vercel

This is a standard Next.js app; Vercel needs no custom build settings.

1. Push this folder to the `Abdul-HaqZ/Portfolio` repository (replacing the old
   site source — keep the old code in git history; do not force-push).
2. In Vercel, open the existing portfolio project (or **Add New → Project** and
   import `Abdul-HaqZ/Portfolio`):
   - Framework preset: **Next.js** (auto-detected)
   - Root directory: repository root (or this folder, if pushed as a subfolder)
   - Build command / output directory: defaults (`next build`)
3. Optional environment variable: `NEXT_PUBLIC_SITE_URL` = the production URL
   (e.g. `https://portfolio-da5c.vercel.app`). Used for canonical/OG URLs,
   sitemap, and robots. Defaults to `https://portfolio-da5c.vercel.app`.
4. Deploy, then verify: `/` (redirects to `/en`), `/de`, `/ur`, `/ar`, `/it`, `/zh`,
   `/en/projects/belegpilot`, `/de/projects/anfragepilot`, `/sitemap.xml`,
   `/robots.txt`, and that all
   GitHub/LinkedIn/email links resolve.

## Content sources

Positioning and facts are taken from the goal workspace documents
(`GOAL.md`, `github-profile-readme-v2.md`, `phase1-project-review.md`,
`world-class-project-slate.md`) and the BelegPilot/AnfragePilot evaluation
reports. Screenshots in `public/screenshots/` are real captures of the running
project frontends with labelled synthetic demo data.

## Placeholders

None. Every claim on the site is intended to be publishable as-is.
