import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { Footer, Header } from "@/components/layout";
import { isLocale, locales } from "@/lib/content";
import { jsonLd, siteUrl } from "@/lib/seo";
import { companyInfo } from "@/lib/company";
import "../globals.css";

export function generateStaticParams() {
  return locales.map((locale) => ({ locale }));
}

export async function generateMetadata({ params }: { params: Promise<{ locale: string }> }): Promise<Metadata> {
  const { locale } = await params;
  const de = locale === "de";
  return {
    title: { default: "NexAura Technologies | Innovating Today. Building Tomorrow.", template: "%s | NexAura Technologies" },
    description: de ? "Intelligente KI-, Cloud- und Softwarelösungen für Ihr Unternehmen." : "Intelligent AI, cloud and software solutions for your business.",
    openGraph: { type: "website", siteName: "NexAura Technologies", locale: de ? "de_DE" : "en_US" },
  };
}

export default async function LocaleLayout({ children, params }: Readonly<{ children: React.ReactNode; params: Promise<{ locale: string }> }>) {
  const { locale } = await params;
  if (!isLocale(locale)) notFound();
  const base = siteUrl();
  const company = companyInfo();
  const socialLinks = [company.linkedIn, company.github].filter((value): value is string => Boolean(value));
  const organization = { "@context": "https://schema.org", "@type": "Organization", name: company.name, ...(base && { url: base }), ...(company.email && { email: company.email }), ...(company.phone && { telephone: company.phone }), ...(company.registeredAddress && { address: company.registeredAddress }), ...(socialLinks.length > 0 && { sameAs: socialLinks }) };
  return <html lang={locale}><body><script type="application/ld+json" dangerouslySetInnerHTML={{ __html: jsonLd(organization) }} /><a className="skip-link" href="#main-content">{locale === "de" ? "Zum Inhalt springen" : "Skip to content"}</a><div id="top"><Header locale={locale} /><main id="main-content" tabIndex={-1}>{children}</main><Footer locale={locale} /></div></body></html>;
}
