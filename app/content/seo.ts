import type { Metadata } from "next";
import { SITE_URL, type LanguageCode } from "./site";

export function canonicalUrl(path: string): string {
  return new URL(path === "/" ? "/" : path.replace(/\/+$/, "") + "/", SITE_URL).toString();
}

export function pageMetadata(title: string, description: string, koPath: string, enPath: string, language: LanguageCode = "ko"): Metadata {
  const ko = canonicalUrl(koPath);
  const en = canonicalUrl(enPath);
  const url = language === "ko" ? ko : en;
  return {
    title,
    description,
    alternates: { canonical: url, languages: { ko, en } },
    openGraph: {
      title, description, url, type: "website",
      locale: language === "ko" ? "ko_KR" : "en_US",
      alternateLocale: [language === "ko" ? "en_US" : "ko_KR"]
    }
  };
}

const organizationId = canonicalUrl("/") + "#organization";
const company = {
  "@type": "Organization",
  "@id": organizationId,
  name: "주식회사 명인",
  alternateName: ["(주)명인", "MIO MYUNG IN Optics CO.,LTD.", "MIO OPTICS"],
  url: canonicalUrl("/"),
  telephone: "+82-31-377-6254",
  email: "mio2008@naver.com",
  address: {
    "@type": "PostalAddress",
    streetAddress: "내삼미동 733-5",
    addressLocality: "오산시",
    addressRegion: "경기도",
    addressCountry: "KR"
  }
};

export function organizationSchema(language: LanguageCode) {
  return {
    "@context": "https://schema.org",
    "@graph": [
      { ...company, description: language === "ko"
        ? "E-Beam 진공 증착 기반 광학코팅 및 글라스 다이싱 전문기업"
        : "E-Beam optical coating and glass dicing specialist in Korea" },
      { "@type": "WebSite", "@id": canonicalUrl("/") + "#website", url: canonicalUrl("/"), name: "MIO MYUNG IN OPTICS", publisher: { "@id": organizationId }, inLanguage: ["ko", "en"] }
    ]
  };
}

export function serviceSchema(slug: "coating" | "dicing", language: LanguageCode, name: string, description: string) {
  const url = canonicalUrl(language === "ko" ? "/products/" + slug : "/en/" + slug);
  return {
    "@context": "https://schema.org",
    "@type": "Service",
    "@id": url + "#service",
    url, name, description,
    provider: { ...company }
  };
}
