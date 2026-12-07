import type { MetadataRoute } from "next";
import { englishExtraPages, languagePairs } from "./content/english-pages";
import { SITE_URL } from "./content/site";

export const dynamic = "force-static";

const siteUrl = process.env.NEXT_PUBLIC_SITE_URL ?? SITE_URL;

const canonicalUrl = (path: string) => new URL(path.endsWith("/") ? path : `${path}/`, siteUrl).toString();

const routes = [
  { path: "/", priority: 1, languages: { ko: "/", en: "/en" } },
  { path: "/en", priority: 1, languages: { ko: "/", en: "/en" } },
  { path: "/what-we-do", priority: 0.7 },
  { path: "/about/greeting", priority: 0.7, languages: { ko: "/about/greeting", en: "/en/about" } },
  { path: "/about/certifications", priority: 0.6 },
  { path: "/about/location", priority: 0.7 },
  { path: "/en/about", priority: 0.7, languages: { ko: "/about/greeting", en: "/en/about" } },
  { path: "/products/custom", priority: 0.8 },
  { path: "/products/coating", priority: 0.8, languages: { ko: "/products/coating", en: "/en/coating" } },
  { path: "/products/dicing", priority: 0.8, languages: { ko: "/products/dicing", en: "/en/dicing" } },
  { path: "/en/coating", priority: 0.8, languages: { ko: "/products/coating", en: "/en/coating" } },
  { path: "/en/dicing", priority: 0.8, languages: { ko: "/products/dicing", en: "/en/dicing" } },
  { path: "/products/optical-mirror", priority: 0.7 },
  { path: "/products/filter", priority: 0.7 },
  { path: "/products/window", priority: 0.7 },
  { path: "/products/prism", priority: 0.7 },
  { path: "/technology/custom-production", priority: 0.8 },
  { path: "/technology/process", priority: 0.7 },
  { path: "/technology/equipment", priority: 0.7 },
  { path: "/technology/certificates", priority: 0.6 }
];

export default function sitemap(): MetadataRoute.Sitemap {
  return [...routes.map(route => ({...route, languages: route.languages ?? (languagePairs[route.path] ? { ko: route.path, en: languagePairs[route.path] } : undefined)})), ...englishExtraPages.map(page => ({path: `/en/${page.slug}`, priority: 0.7, languages: { ko: page.koHref, en: `/en/${page.slug}` }}))].map((route) => ({
    url: canonicalUrl(route.path),
    changeFrequency: "monthly",
    priority: route.priority,
    alternates: route.languages
      ? {
          languages: {
            ko: canonicalUrl(route.languages.ko),
            en: canonicalUrl(route.languages.en)
          }
        }
      : undefined
  }));
}
