import Link from "next/link";
import { notFound } from "next/navigation";
import { ContactBanner, Label } from "@/components/content-blocks";
import { isLocale } from "@/lib/content";
import { industries } from "@/lib/industries";
import { pageMetadata } from "@/lib/seo";

export async function generateMetadata({ params }: { params: Promise<{ locale: string }> }) {
  const { locale } = await params;
  if (!isLocale(locale)) return {};
  return pageMetadata(locale, locale === "de" ? "Branchen" : "Industries", locale === "de" ? "Mögliche digitale Lösungen für unterschiedliche Branchen und Herausforderungen." : "Explore potential digital solutions for different industries and challenges.", { en: "/en/industries", de: "/de/industries" });
}

export default async function IndustriesPage({ params }: { params: Promise<{ locale: string }> }) {
  const { locale } = await params;
  if (!isLocale(locale)) notFound();
  return <><section className="container page-section"><Label>{locale === "de" ? "BRANCHEN" : "INDUSTRIES"}</Label><h1>{locale === "de" ? "Technologie im Kontext." : "Technology in context."}</h1><p className="page-intro">{locale === "de" ? "Jedes Unternehmen hat eigene Anforderungen. Entdecken Sie mögliche Anwendungsfelder – keine Referenzen oder Erfahrungsnachweise." : "Every business has different needs. Explore potential applications, not claims of prior industry experience."}</p><div className="service-grid">{industries.map((industry) => <Link className="service-card" key={industry.slug} href={`/${locale}/industries/${industry.slug}`}><div><h2>{industry[locale].name}</h2><p>{industry[locale].introduction}</p></div><span className="inline-link">{locale === "de" ? "Mehr erfahren" : "Explore"} ↗</span></Link>)}</div></section><ContactBanner locale={locale} /></>;
}
