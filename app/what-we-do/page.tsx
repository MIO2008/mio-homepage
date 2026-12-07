import Link from "next/link";
import { SITE_URL } from "../content/site";

const processSteps = [
  {
    title: "Dicing",
    description: "광학 소재를 목표 규격에 맞춰 정밀하게 절단하고 치수 안정성을 확인합니다."
  },
  {
    title: "E-beam Coating",
    description: "진공 증착 기반의 박막 코팅으로 투과율, 반사율, 파장 특성을 제어합니다."
  },
  {
    title: "Data Verification",
    description: "양산 제품의 광학 특성 그래프를 통해 품질과 재현성을 검증합니다."
  }
];

export const metadata = {
  title: "광학코팅 및 Glass Dicing 서비스 | 주식회사 명인",
  description: "정밀 Dicing, E-beam 진공 증착과 양산 제품의 광학 특성 검증 공정을 소개합니다.",
  alternates: { canonical: `${SITE_URL}/what-we-do/` },
  openGraph: {
    title: "광학코팅 및 Glass Dicing 서비스 | 주식회사 명인",
    description: "정밀 Dicing, E-beam 진공 증착과 양산 제품의 광학 특성 검증 공정을 소개합니다.",
    url: `${SITE_URL}/what-we-do/`,
    type: "website",
    locale: "ko_KR"
  }
};

export default function WhatWeDoPage() {
  return (
    <main className="what-detail-page">
      <header className="detail-header">
        <Link className="detail-brand" href="/">
          MiO
        </Link>
        <Link className="detail-back" href="/#products">
          제품·서비스로 돌아가기
        </Link>
      </header>

      <section className="what-detail-hero">
        <div className="what-detail-copy">
          <p className="section-kicker">WHAT WE DO</p>
          <h1>Dicing &amp; E-beam Coating</h1>
          <p>
            정밀 Dicing, E-beam 진공 증착, 양산 특성 데이터 검증까지 제품 제작에 필요한 핵심 공정을
            일관된 품질 기준으로 관리합니다.
          </p>
        </div>

        <div className="what-process-summary" aria-label="What We Do process summary">
          {processSteps.map((step) => (
            <article key={step.title}>
              <span>{step.title}</span>
              <p>{step.description}</p>
            </article>
          ))}
        </div>

        <div className="what-detail-gallery">
          <article className="what-detail-card">
            <div className="what-detail-card-copy">
              <h2>제품 및 생산 기술</h2>
              <p>공정별 상세 서비스와 생산설비를 확인하실 수 있습니다.</p>
              <ul>
                <li><Link href="/products/dicing/">글라스 다이싱 및 정밀 절단</Link></li>
                <li><Link href="/products/coating/">E-Beam 증착코팅 및 광학 박막 코팅</Link></li>
                <li><Link href="/technology/equipment/">생산 및 측정 설비</Link></li>
              </ul>
            </div>
          </article>
        </div>
      </section>
    </main>
  );
}
