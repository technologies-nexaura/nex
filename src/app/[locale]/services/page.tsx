import { notFound } from "next/navigation";
import { ContactBanner, Label } from "@/components/content-blocks";
import { ServiceCards } from "@/components/service-cards";
import { Reveal } from "@/components/reveal";
import { copy, isLocale } from "@/lib/content";
import { pageMetadata } from "@/lib/seo";

export async function generateMetadata({ params }: { params: Promise<{ locale: string }> }) {
  const { locale } = await params;
  if (!isLocale(locale)) return {};
  return pageMetadata(locale, locale === "de" ? "IT-Leistungen" : "IT Services", copy[locale].servicePageText, { en: "/en/services", de: "/de/services" });
}

export default async function ServicesPage({ params }: { params: Promise<{ locale: string }> }) {
  const { locale } = await params;
  if (!isLocale(locale)) notFound();
  const t = copy[locale];
  return <><section className="container page-section services-redesign"><Label>{t.servicePageLabel}</Label><h1>{t.servicePageTitle}</h1><p className="page-intro">{t.servicePageText}</p><Reveal><ServiceCards locale={locale} /></Reveal></section><ContactBanner locale={locale} /></>;
}
