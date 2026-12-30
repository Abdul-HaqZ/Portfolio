import type { Metadata, Viewport } from "next";
import { notFound } from "next/navigation";
import type { ReactNode } from "react";
import Header from "@/components/Header";
import ScrollChrome from "@/components/ScrollChrome";
import CursorDot from "@/components/CursorDot";
import Footer from "@/components/Footer";
import { site } from "@/lib/content";
import { getDictionary, isLocale, locales, rtlLocales } from "@/lib/i18n";
import { themeInitScript } from "@/lib/theme";
import "../globals.css";

export const viewport: Viewport = {
  themeColor: "#05080F",
  colorScheme: "dark",
};

export function generateStaticParams() {
  return locales.map((locale) => ({ locale }));
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ locale: string }>;
}): Promise<Metadata> {
  const { locale } = await params;
  if (!isLocale(locale)) return {};
  const dict = getDictionary(locale);
  const url = `${site.url.replace(/\/$/, "")}/${locale}`;
  return {
    metadataBase: new URL(site.url),
    title: { default: dict.meta.title, template: `%s — ${site.name}` },
    description: dict.meta.description,
    keywords: [
      "AI Integration",
      "Application Developer",
      "Next.js",
      "TypeScript",
      "FastAPI",
      "LLM evaluation",
      "MCP",
      "RAG",
      "EvolveMyCo",
    ],
    authors: [{ name: site.name, url: site.github }],
    alternates: {
      canonical: url,
      languages: {
        ...Object.fromEntries(
          locales.map((l) => [l, `${site.url.replace(/\/$/, "")}/${l}`]),
        ),
        "x-default": `${site.url.replace(/\/$/, "")}/en`,
      },
    },
    openGraph: {
      type: "website",
      url,
      title: dict.meta.title,
      description: dict.meta.description,
      siteName: site.name,
      locale,
      images: [
        {
          url: "/og.png",
          width: 1200,
          height: 630,
          alt: "Abdul Haq Zulfiqar — Software Engineer, web, mobile and AI integration",
        },
      ],
    },
    twitter: {
      card: "summary_large_image",
      title: dict.meta.title,
      description: dict.meta.description,
      images: ["/og.png"],
    },
    robots: { index: true, follow: true },
  };
}

const personJsonLd = {
  "@context": "https://schema.org",
  "@type": "Person",
  name: site.name,
  jobTitle: "Software Engineer",
  email: `mailto:${site.email}`,
  url: site.url,
  sameAs: [site.github, site.linkedin],
  alumniOf: { "@type": "CollegeOrUniversity", name: "FAST-NUCES, Islamabad" },
  // Truthful language list: Urdu native, English professional, German A1–early A2.
  // Site translation into Arabic does not imply fluency.
  knowsLanguage: ["Urdu", "English", "German"],
  address: { "@type": "PostalAddress", addressLocality: "Islamabad", addressCountry: "PK" },
};

export default async function LocaleLayout({
  children,
  params,
}: {
  children: ReactNode;
  params: Promise<{ locale: string }>;
}) {
  const { locale } = await params;
  if (!isLocale(locale)) notFound();
  const dict = getDictionary(locale);
  const dir = rtlLocales.includes(locale) ? "rtl" : "ltr";

  return (
    <html lang={locale} dir={dir} data-theme="night" suppressHydrationWarning>
      <head>
        <script dangerouslySetInnerHTML={{ __html: themeInitScript }} />
      </head>
      <body>
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(personJsonLd) }}
        />
        <a
          href="#main"
          className="sr-only focus:not-sr-only focus:absolute focus:start-4 focus:top-4 focus:z-50 focus:rounded-full focus:bg-accent-400 focus:px-4 focus:py-2 focus:font-semibold focus:text-navy-950"
        >
          {dict.ui.skipToContent}
        </a>
        <ScrollChrome topLabel={dict.ui.backToTop} />
        <CursorDot />
        <Header locale={locale} dict={dict} />
        <main id="main">{children}</main>
        <Footer dict={dict} />
      </body>
    </html>
  );
}
