import { notFound } from "next/navigation";
import { Label } from "@/components/content-blocks";
import { isLocale, locales } from "@/lib/content";
import { pageMetadata } from "@/lib/seo";

const documents = ["imprint", "privacy"] as const;

export function generateStaticParams() {
  return locales.flatMap((locale) => documents.map((document) => ({ locale, document })));
}

export async function generateMetadata({ params }: { params: Promise<{ locale: string; document: string }> }) {
  const { locale, document } = await params;
  if (!isLocale(locale) || !documents.some((item) => item === document)) return {};
  const title = document === "imprint" ? (locale === "de" ? "Impressum – Entwurf" : "Legal notice – draft") : (locale === "de" ? "Datenschutz – Entwurf" : "Privacy notice – draft");
  return { ...pageMetadata(locale, title, title, { en: `/en/legal/${document}`, de: `/de/legal/${document}` }), robots: { index: false, follow: true } };
}

export default async function LegalDraftPage({ params }: { params: Promise<{ locale: string; document: string }> }) {
  const { locale, document } = await params;
  if (!isLocale(locale) || !documents.some((item) => item === document)) notFound();
  const de = locale === "de";
  const imprint = document === "imprint";
  return <section className="container page-section"><Label>{de ? "UNVOLLSTÄNDIGER ENTWURF" : "INCOMPLETE DRAFT"}</Label><h1>{imprint ? (de ? "Impressum" : "Legal notice") : (de ? "Datenschutz" : "Privacy notice")}</h1><p className="page-intro">{de ? "Diese Seite ist ein Platzhalter und kein vollständiger Rechtstext. Vor der Veröffentlichung müssen die Angaben ergänzt und rechtlich geprüft werden." : "This page is a placeholder, not a complete legal notice. The information must be completed and legally reviewed before launch."}</p><div className="detail-grid">{imprint ? <article><h2>{de ? "Unternehmensangaben erforderlich" : "Business information required"}</h2><p>{de ? "Anbieter, ladungsfähige Anschrift, Kontaktangaben und gegebenenfalls Register- und Steuerangaben sind vom Unternehmen bereitzustellen." : "The company must provide its legal identity, address, contact details and any applicable registration and tax information."}</p></article> : <><article><h2>{de ? "Kontaktanfragen" : "Contact enquiries"}</h2><p>{de ? "Das Formular verarbeitet die eingegebenen Angaben zur Bearbeitung Ihrer Anfrage. Die rechtlich geprüfte Datenschutzerklärung muss insbesondere Verantwortliche, Rechtsgrundlage, Empfänger, Speicherdauer und Betroffenenrechte benennen." : "The form processes the submitted information to handle your enquiry. The legally reviewed notice must identify the controller, legal basis, recipients, retention period and your rights."}</p></article><article><h2>{de ? "Dienstleister und Datenflüsse" : "Providers and data flows"}</h2><p>{de ? "Je nach Konfiguration werden Cloudflare Turnstile zur Sicherheitsprüfung, Upstash zur Begrenzung von Anfragen und Resend für E-Mails verwendet. Hosting, Schriftarten und gegebenenfalls CMS-Dienste sowie internationale Datenübermittlungen müssen ebenfalls geprüft und beschrieben werden." : "Depending on configuration, Cloudflare Turnstile verifies submissions, Upstash limits requests and Resend sends emails. Hosting, fonts, any CMS services and international data transfers also require review and disclosure."}</p></article></>}</div></section>;
}
