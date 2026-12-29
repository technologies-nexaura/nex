import { notFound } from "next/navigation";
import { EnquiryForm } from "@/components/enquiry-form";
import { Label } from "@/components/content-blocks";
import { copy, isLocale } from "@/lib/content";

export async function generateMetadata({ params }: { params: Promise<{ locale: string }> }) {
  const { locale } = await params;
  return { title: locale === "de" ? "Kontakt" : "Contact", description: locale === "de" ? copy.de.formText : copy.en.formText };
}

export default async function ContactPage({ params }: { params: Promise<{ locale: string }> }) {
  const { locale } = await params;
  if (!isLocale(locale)) notFound();
  const t = copy[locale];
  return <section className="container page-section contact-layout"><div><Label>{t.contactLabel}</Label><h1>{t.formTitle}</h1><p className="page-intro">{t.formText}</p></div><EnquiryForm locale={locale} /></section>;
}
