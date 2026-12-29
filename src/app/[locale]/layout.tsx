import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { Analytics } from "@vercel/analytics/react";
import { Footer, Header } from "@/components/layout";
import { isLocale, locales } from "@/lib/content";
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
  return <html lang={locale}><body><a className="skip-link" href="#main-content">{locale === "de" ? "Zum Inhalt springen" : "Skip to content"}</a><div id="top"><Header locale={locale} /><main id="main-content" tabIndex={-1}>{children}</main><Footer locale={locale} /></div>{process.env.NEXT_PUBLIC_ENABLE_ANALYTICS === "true" && <Analytics />}</body></html>;
}
