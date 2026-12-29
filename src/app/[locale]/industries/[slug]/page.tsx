import Link from "next/link";
import { notFound } from "next/navigation";
import { BreadcrumbSchema } from "@/components/breadcrumb-schema";
import { ContactBanner, Label } from "@/components/content-blocks";
import { isLocale, locales, services, servicePath } from "@/lib/content";
import { industries, industryExamples } from "@/lib/industries";
import { pageMetadata } from "@/lib/seo";

export function generateStaticParams() {
  return locales.flatMap((locale) => industries.map((industry) => ({ locale, slug: industry.slug })));
}

export async function generateMetadata({ params }: { params: Promise<{ locale: string; slug: string }> }) {
  const { locale, slug } = await params;
  if (!isLocale(locale)) return {};
  const industry = industries.find((item) => item.slug === slug);
  return industry ? pageMetadata(locale, industry[locale].name, industry[locale].introduction, { en: `/en/industries/${slug}`, de: `/de/industries/${slug}` }) : {};
}

export default async function IndustryPage({ params }: { params: Promise<{ locale: string; slug: string }> }) {
  const { locale, slug } = await params;
  if (!isLocale(locale)) notFound();
  const industry = industries.find((item) => item.slug === slug);
  if (!industry) notFound();
  const text = industry[locale];
  return <><BreadcrumbSchema items={[{ name: locale === "de" ? "Startseite" : "Home", path: `/${locale}` }, { name: locale === "de" ? "Branchen" : "Industries", path: `/${locale}/industries` }, { name: text.name, path: `/${locale}/industries/${slug}` }]} /><section className="container page-section"><Link className="back-link" href={`/${locale}/industries`}>← {locale === "de" ? "Branchen" : "Industries"}</Link><Label>{locale === "de" ? "MÖGLICHE ANWENDUNGSFELDER" : "POTENTIAL APPLICATIONS"}</Label><h1>{text.name}</h1><p className="page-intro">{text.introduction}</p><div className="detail-grid"><article><h2>{locale === "de" ? "Mögliche Herausforderung" : "Potential challenge"}</h2><p>{text.challenge}</p></article><article><h2>{locale === "de" ? "Möglicher Lösungsansatz" : "Possible approach"}</h2><p>{text.solution}</p></article><article><h2>{locale === "de" ? "Illustratives Anwendungsbeispiel" : "Illustrative use case"}</h2><p>{industryExamples[industry.slug][locale]}</p><p>{locale === "de" ? "Dieses Beispiel beschreibt kein abgeschlossenes Kundenprojekt." : "This example does not describe completed client work."}</p></article><article><h2>{locale === "de" ? "Relevante Kompetenzen" : "Relevant capabilities"}</h2><ul className="detail-list">{services.filter((service) => industry.services.includes(service.slug)).map((service) => <li key={service.slug}>{service[locale].offer}</li>)}</ul></article></div><h2>{locale === "de" ? "Passende Leistungen" : "Related services"}</h2><div className="other-services">{services.filter((service) => industry.services.includes(service.slug)).map((service) => <Link key={service.slug} href={servicePath(locale, service)}>{service[locale].title} ↗</Link>)}</div></section><ContactBanner locale={locale} /></>;
}
