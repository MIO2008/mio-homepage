import CustomManufacturing from "../../components/CustomManufacturing";
import Facilities from "../../components/Facilities";
import CoatingProcess from "../../components/CoatingProcess";
import EnglishOverview from "../../components/EnglishOverview";
import { englishExtraPages } from "../../content/english-pages";
import { pageMetadata } from "../../content/seo";
import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { notFound } from "next/navigation";
import SiteHeader from "../../components/SiteHeader";
import ServiceDetail from "../../components/ServiceDetail";
import { englishDetailPages, getEnglishDetailPage } from "../../content/site";

type EnglishPageProps = {
  params: Promise<{ slug: string }>;
};

export function generateStaticParams() {
  return [...englishDetailPages, ...englishExtraPages].map((page) => ({ slug: page.slug }));
}

export async function generateMetadata({ params }: EnglishPageProps): Promise<Metadata> {
  const { slug } = await params;
  const extra = englishExtraPages.find(page => page.slug === slug);
  if (extra) {
    const title = slug === "custom-production" ? "Custom Coating & Dicing Requirements | MIO OPTICS" : `${extra.title} | MIO OPTICS`;
    return pageMetadata(title, extra.summary, extra.koHref, `/en/${slug}`, "en");
  }
  const page = getEnglishDetailPage(slug);
  if (!page) return {};
  return pageMetadata(page.metadataTitle, page.metadataDescription, page.koHref, `/en/${slug}`, "en");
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
