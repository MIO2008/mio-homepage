import SiteHeader from "./SiteHeader";
import Link from "next/link";
import styles from "./CustomManufacturing.module.css";

export default function CustomManufacturing({ english = false }: { english?: boolean }) {
  const cards = english ? [
    { title: "Optical coating", items: ["Substrate material and dimensions", "Coating type and coated surfaces", "Operating wavelength range", "Target transmission and reflectance", "Angle of incidence and operating environment"], href: "/en/coating" },
    { title: "Precision dicing", items: ["Original material and thickness", "Drawing and finished dimensions", "Dimensional tolerances", "Chipping and visual inspection criteria", "Sample and production quantities"], href: "/en/dicing" }
  ] : [
    { title: "증착코팅", items: ["기판 소재 및 크기", "코팅 종류 및 적용 면", "사용 파장 범위", "목표 투과율·반사율", "입사각 및 사용 환경"], href: "/products/coating" },
    { title: "정밀 다이싱", items: ["원판 소재 및 두께", "가공 도면 및 제품 크기", "치수 허용 공차", "치핑 및 외관 검사 기준", "샘플 및 양산 수량"], href: "/products/dicing" }
  ];
  const steps = english ? ["Specification discussion", "Manufacturing review", "Sample evaluation", "Production discussion"] : ["사양 협의", "제작 검토", "샘플 평가", "양산 협의"];
  return <main className={styles.page} lang={english ? "en" : "ko"}>
    <SiteHeader english={english} koHref="/technology/custom-production" enHref="/en/custom-production" />
    <section className={styles.wrap}>
      <header className={styles.heading}><p>CUSTOM MANUFACTURING</p><h1>{english ? "Custom Manufacturing" : "맞춤제작"}</h1><div>{english ? "We review manufacturing feasibility based on your drawings and requirements." : "고객의 도면과 요구 사양을 바탕으로 제작 가능 여부를 검토합니다."}</div></header>
      <div className={styles.cards}>{cards.map((card, i) => <article key={card.title} className={styles.card}>
        <h2><svg viewBox="0 0 48 48" width="42" height="42" fill="none" stroke="currentColor" strokeWidth="2" aria-hidden="true">{i === 0 ? <><path d="M4 15 24 5 44 15 24 25Z"/><path d="m4 24 20 10 20-10M4 33l20 10 20-10"/></> : <><rect x="5" y="5" width="38" height="38" rx="3"/><path d="M17 5v38M30 5v38M5 17h38M5 30h38"/></>}</svg>{card.title}</h2>
        <ul>{card.items.map(item => <li key={item}>{item}</li>)}</ul>
        <Link href={card.href}>{english ? "Service details" : "서비스 상세보기"} →</Link>
      </article>)}</div>
      <ol className={styles.steps} aria-label={english ? "Manufacturing workflow" : "제작 절차"}>{steps.map((step,i) => <li key={step}><span>0{i+1}</span>{step}</li>)}</ol>
      <div className={styles.note}><p>{english ? "Even if your specifications are not finalized, we can discuss your drawings or samples." : "확정된 사양이 없더라도 도면이나 샘플을 바탕으로 상담이 가능합니다."}</p><a href="mailto:mio2008@naver.com">{english ? "Request a consultation" : "맞춤제작 문의하기"} →</a></div>
    </section>
  </main>;
}
