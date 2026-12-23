import type { Metadata } from "next";
import JsonLd from "../components/JsonLd";
import { pageMetadata, organizationSchema } from "../content/seo";
import SiteHome from "../components/SiteHome";
import { enHomeContent } from "../content/site";

export const metadata: Metadata = pageMetadata(
  "MIO OPTICS | Optical Coating & Glass Dicing Specialist in Korea",
  "MIO OPTICS specializes in E-Beam Optical Coating, Glass Dicing, Optical Filters and Precision Optical Components in Korea.",
  "/", "/en", "en"
);

export default function EnglishHomePage() {
  return <><JsonLd data={organizationSchema("en")} /><SiteHome content={enHomeContent} /></>;
}
