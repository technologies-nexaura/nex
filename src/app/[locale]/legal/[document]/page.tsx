import { notFound } from "next/navigation";
import { Label } from "@/components/content-blocks";
import { isLocale, locales } from "@/lib/content";
import { pageMetadata } from "@/lib/seo";
import { companyInfo } from "@/lib/company";

const documents = ["imprint", "privacy", "cookies"] as const;

export function generateStaticParams() {
  return locales.flatMap((locale) => documents.map((document) => ({ locale, document })));
}

export async function generateMetadata({ params }: { params: Promise<{ locale: string; document: string }> }) {
  const { locale, document } = await params;
  if (!isLocale(locale) || !documents.some((item) => item === document)) return {};
  const title = document === "imprint" ? (locale === "de" ? "Impressum – Entwurf" : "Legal notice – draft") : document === "cookies" ? (locale === "de" ? "Cookie-Einstellungen" : "Cookie settings") : (locale === "de" ? "Datenschutz – Entwurf" : "Privacy notice – draft");
  return { ...pageMetadata(locale, title, title, { en: `/en/legal/${document}`, de: `/de/legal/${document}` }), robots: { index: false, follow: true } };
}

export default async function LegalDraftPage({ params }: { params: Promise<{ locale: string; document: string }> }) {
  const { locale, document } = await params;
  if (!isLocale(locale) || !documents.some((item) => item === document)) notFound();
  const de = locale === "de";
  const imprint = document === "imprint";
  const company = companyInfo();
  const businessDetails = [
    [de ? "Rechtlicher Name" : "Legal name", company.legalName],
    [de ? "Geschäftsanschrift" : "Registered address", company.registeredAddress],
    [de ? "E-Mail" : "Email", company.email],
    [de ? "Telefon" : "Telephone", company.phone],
    [de ? "Registerangaben" : "Registration details", company.registration],
    [de ? "Umsatzsteuer-ID" : "VAT ID", company.vatId],
  ] as const;
  if (document === "cookies") return <section className="container page-section"><Label>{de ? "DATENSCHUTZ" : "PRIVACY"}</Label><h1>{de ? "Cookie-Einstellungen" : "Cookie settings"}</h1><p className="page-intro">{de ? "Auf dieser Website sind derzeit keine optionalen Analyse- oder Werbe-Cookies aktiviert. Es gibt daher keine optionalen Einstellungen zu ändern." : "This site does not currently enable optional analytics or advertising cookies, so there are no optional preferences to change."}</p><div className="detail-grid"><article><h2>{de ? "Notwendige Dienste" : "Essential services"}</h2><p>{de ? "Das Kontaktformular kann Cloudflare Turnstile zur Sicherheitsprüfung laden. Weitere Informationen und die noch ausstehende rechtliche Prüfung finden Sie im Datenschutzentwurf." : "The contact form may load Cloudflare Turnstile for security verification. See the draft privacy notice for further information and the outstanding legal review."}</p></article></div></section>;
  return <section className="container page-section"><Label>{de ? "UNVOLLSTÄNDIGER ENTWURF" : "INCOMPLETE DRAFT"}</Label><h1>{imprint ? (de ? "Impressum" : "Legal notice") : (de ? "Datenschutz" : "Privacy notice")}</h1><p className="page-intro">{de ? "Diese Seite ist ein Platzhalter und kein vollständiger Rechtstext. Vor der Veröffentlichung müssen die Angaben ergänzt und rechtlich geprüft werden." : "This page is a placeholder, not a complete legal notice. The information must be completed and legally reviewed before launch."}</p><div className="detail-grid">{imprint ? <article><h2>{de ? "Unternehmensangaben" : "Business information"}</h2>{businessDetails.filter(([, value]) => value).map(([label, value]) => <p key={label}><strong>{label}:</strong> {value}</p>)}<p>{de ? "Fehlende Anbieter-, Kontakt-, Register- und Steuerangaben müssen geprüft und gegebenenfalls ergänzt werden." : "Missing legal identity, contact, registration and tax information must be reviewed and supplied where applicable."}</p></article> : <><article><h2>{de ? "Kontaktanfragen" : "Contact enquiries"}</h2><p>{de ? "Das Formular verarbeitet die eingegebenen Angaben zur Bearbeitung Ihrer Anfrage. Die rechtlich geprüfte Datenschutzerklärung muss insbesondere Verantwortliche, Rechtsgrundlage, Empfänger, Speicherdauer und Betroffenenrechte benennen." : "The form processes the submitted information to handle your enquiry. The legally reviewed notice must identify the controller, legal basis, recipients, retention period and your rights."}</p></article><article><h2>{de ? "Dienstleister und Datenflüsse" : "Providers and data flows"}</h2><p>{de ? "Je nach Konfiguration werden Cloudflare Turnstile zur Sicherheitsprüfung, Upstash zur Begrenzung von Anfragen und Resend für E-Mails verwendet. Hosting, Schriftarten und gegebenenfalls CMS-Dienste sowie internationale Datenübermittlungen müssen ebenfalls geprüft und beschrieben werden." : "Depending on configuration, Cloudflare Turnstile verifies submissions, Upstash limits requests and Resend sends emails. Hosting, fonts, any CMS services and international data transfers also require review and disclosure."}</p></article></>}</div></section>;
}
