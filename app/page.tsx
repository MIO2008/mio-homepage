import type { Metadata } from "next";
import JsonLd from "./components/JsonLd";
import { pageMetadata, organizationSchema } from "./content/seo";
import SiteHome from "./components/SiteHome";
import { koHomeContent } from "./content/site";

export const metadata: Metadata = pageMetadata(
  "주식회사 명인 | 광학코팅·박막증착·Glass Dicing 전문기업",
  "주식회사 명인은 E-Beam 광학코팅, Glass Dicing, 광학필터와 정밀 광학부품을 제조하는 전문기업입니다.",
  "/", "/en", "ko"
);

export default function Home() {
  return <><JsonLd data={organizationSchema("ko")} /><SiteHome content={koHomeContent} /></>;
}
