import CustomManufacturing from "../../components/CustomManufacturing";
import Facilities from "../../components/Facilities";
import CoatingProcess from "../../components/CoatingProcess";
import EnglishOverview from "../../components/EnglishOverview";
import { englishExtraPages } from "../../content/english-pages";
import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { notFound } from "next/navigation";
import SiteHeader from "../../components/SiteHeader";
import ServiceDetail from "../../components/ServiceDetail";
import { englishDetailPages, getEnglishDetailPage, SITE_URL } from "../../content/site";

type EnglishPageProps = {
  params: Promise<{ slug: string }>;
};

export function generateStaticParams() {
  return [...englishDetailPages, ...englishExtraPages].map((page) => ({ slug: page.slug }));
}

export async function generateMetadata({ params }: EnglishPageProps): Promise<Metadata> {
  const { slug } = await params;
  const extra = englishExtraPages.find(page => page.slug === slug);
  if (extra) return { title: `${extra.title} | MIO OPTICS`, description: extra.summary, alternates: { canonical: `${SITE_URL}/en/${slug}/`, languages: { ko: `${SITE_URL}${extra.koHref}/`, en: `${SITE_URL}/en/${slug}/` } } };
  const page = getEnglishDetailPage(slug);

  if (!page) {
    return {};
  }

  const enUrl = `${SITE_URL}/en/${page.slug}`;
  const koUrl = `${SITE_URL}${page.koHref}`;

  return {
    title: page.metadataTitle,
    description: page.metadataDescription,
    alternates: {
      canonical: enUrl,
      languages: {
        ko: koUrl,
        en: enUrl
      }
    },
    openGraph: {
      title: page.metadataTitle,
      description: page.metadataDescription,
      url: enUrl,
      type: "website",
      locale: "en_US",
      alternateLocale: ["ko_KR"]
    }
  };
}

export default async function EnglishDetailPage({ params }: EnglishPageProps) {
  const { slug } = await params;
  if (slug === "custom-production") return <CustomManufacturing english />;
  if (slug === "coating" || slug === "dicing") {
    return <ServiceDetail slug={slug} english />;
  }
  const extra = englishExtraPages.find(page => page.slug === slug);
  if (extra?.kind === "equipment") return <Facilities english />;
  if (extra?.kind === "process") return <CoatingProcess english />;
  if (extra) return <EnglishOverview page={extra} />;
  const page = getEnglishDetailPage(slug);

  if (!page) {
    notFound();
  }

  if (page.kind === "about") {
    return (
      <main className="info-page" lang="en">
        <SiteHeader english koHref={page.koHref} enHref={`/en/${slug}`} />

        <section className="info-hero">
          <p className="section-kicker">ABOUT US</p>
          <h1>{page.title}</h1>
          <strong>{page.lead}</strong>
          <div className="info-copy">
            {page.body.map((paragraph) => (
              <p key={paragraph}>{paragraph}</p>
            ))}
          </div>
          <p className="info-footer">{page.footer}</p>
        </section>
      </main>
    );
  }

  return (
    <main className="product-detail-page" lang="en">
      <SiteHeader english koHref={page.koHref} enHref={`/en/${slug}`} />

      <section className="detail-hero">
        <div className="detail-media">
          <Image src={page.image} alt={page.title} fill priority sizes="(max-width: 900px) 100vw, 48vw" />
        </div>

        <div className="detail-copy">
          <p className="section-kicker">PRODUCT DETAIL</p>
          <h1>{page.title}</h1>
          <p>{page.summary}</p>

          <div className="detail-lists">
            <section>
              <h2>Key Features</h2>
              <ul>
                {page.features.map((feature) => (
                  <li key={feature}>{feature}</li>
                ))}
              </ul>
            </section>
            <section>
              <h2>Applications</h2>
              <ul>
                {page.applications.map((application) => (
                  <li key={application}>{application}</li>
                ))}
              </ul>
            </section>
          </div>
        </div>
      </section>
    </main>
  );
}
