import { notFound } from "next/navigation";
import { EnquiryForm } from "@/components/enquiry-form";
import { Label } from "@/components/content-blocks";
import { copy, isLocale } from "@/lib/content";
import { pageMetadata } from "@/lib/seo";

export async function generateMetadata({ params }: { params: Promise<{ locale: string }> }) {
  const { locale } = await params;
  if (!isLocale(locale)) return {};
  return pageMetadata(locale, locale === "de" ? "Projekt anfragen" : "Discuss your project", copy[locale].formText, { en: "/en/contact", de: "/de/contact" });
}

export default async function ContactPage({ params }: { params: Promise<{ locale: string }> }) {
  const { locale } = await params;
  if (!isLocale(locale)) notFound();
  const t = copy[locale];
  return <section className="container page-section contact-layout contact-redesign"><div><Label>{t.contactLabel}</Label><h1>{t.formTitle}</h1><p className="page-intro">{t.formText}</p><div className="contact-intro-note"><span>01 / 02 / 03</span><p>{locale === "de" ? "Ihre Ziele. Ihre Herausforderung. Ein gemeinsamer nächster Schritt." : "Your goals. Your challenge. A thoughtful next step together."}</p></div></div><EnquiryForm locale={locale} /></section>;
}
