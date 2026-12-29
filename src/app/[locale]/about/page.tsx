import { notFound } from "next/navigation";
import { ContactBanner, Label, Why } from "@/components/content-blocks";
import { copy, isLocale } from "@/lib/content";

export async function generateMetadata({ params }: { params: Promise<{ locale: string }> }) {
  const { locale } = await params;
  return { title: locale === "de" ? "Über uns" : "About", description: locale === "de" ? copy.de.aboutText : copy.en.aboutText };
}

export default async function AboutPage({ params }: { params: Promise<{ locale: string }> }) {
  const { locale } = await params;
  if (!isLocale(locale)) notFound();
  const t = copy[locale];
  return <><section className="container page-section"><Label>{t.aboutLabel}</Label><h1>{t.aboutTitle}</h1><p className="page-intro">{t.aboutText}</p><div className="about-body"><p>{t.aboutBody}</p><div className="detail-grid"><article><h2>{t.vision}</h2><p>{t.visionText}</p></article><article><h2>{t.team}</h2><p>{t.teamText}</p></article></div></div></section><Why locale={locale} /><ContactBanner locale={locale} /></>;
}
