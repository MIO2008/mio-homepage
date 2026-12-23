import type { MetadataRoute } from "next";
import { languagePairs } from "./content/english-pages";
import { canonicalUrl } from "./content/seo";

export const dynamic = "force-static";

export default function sitemap(): MetadataRoute.Sitemap {
  // Measurement is an alternate initial tab of the equipment page, not a separate canonical URL.
  return Object.entries(languagePairs)
    .filter(([ko]) => ko !== "/technology/measurement")
    .flatMap(([ko, en]) => {
      const languages = { ko: canonicalUrl(ko), en: canonicalUrl(en) };
      return [languages.ko, languages.en].map(url => ({ url, alternates: { languages } }));
    });
}
