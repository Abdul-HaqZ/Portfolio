import type { MetadataRoute } from "next";
import { projects, site } from "@/lib/content";
import { locales } from "@/lib/i18n";

export default function sitemap(): MetadataRoute.Sitemap {
  const base = site.url.replace(/\/$/, "");
  const languages = Object.fromEntries(locales.map((l) => [l, `${base}/${l}`]));
  const entries: MetadataRoute.Sitemap = locales.map((locale) => ({
    url: `${base}/${locale}`,
    changeFrequency: "monthly",
    priority: locale === "en" ? 1 : 0.9,
    alternates: { languages },
  }));
  for (const locale of locales) {
    for (const p of projects.filter((p) => p.detailPage)) {
      entries.push({
        url: `${base}/${locale}/projects/${p.slug}`,
        changeFrequency: "monthly",
        priority: 0.8,
        alternates: {
          languages: Object.fromEntries(
            locales.map((l) => [l, `${base}/${l}/projects/${p.slug}`]),
          ),
        },
      });
    }
  }
  return entries;
}
