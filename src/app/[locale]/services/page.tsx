import { notFound } from "next/navigation";
import { ContactBanner, Label } from "@/components/content-blocks";
import { ServiceCards } from "@/components/service-cards";
import { Reveal } from "@/components/reveal";
import { copy, isLocale } from "@/lib/content";

export async function generateMetadata({ params }: { params: Promise<{ locale: string }> }) {
  const { locale } = await params;
  return { title: locale === "de" ? "Leistungen" : "Services", description: locale === "de" ? copy.de.servicePageText : copy.en.servicePageText };
}

export default async function ServicesPage({ params }: { params: Promise<{ locale: string }> }) {
  const { locale } = await params;
  if (!isLocale(locale)) notFound();
  const t = copy[locale];
  return <><section className="container page-section"><Label>{t.servicePageLabel}</Label><h1>{t.servicePageTitle}</h1><p className="page-intro">{t.servicePageText}</p><Reveal><ServiceCards locale={locale} /></Reveal></section><ContactBanner locale={locale} /></>;
}
