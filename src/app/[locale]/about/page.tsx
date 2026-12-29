import { notFound } from "next/navigation";
import Link from "next/link";
import { ContactBanner, Label, Why } from "@/components/content-blocks";
import { copy, isLocale } from "@/lib/content";
import { pageMetadata } from "@/lib/seo";
import { getCompany } from "@/lib/sanity-content";

export async function generateMetadata({ params }: { params: Promise<{ locale: string }> }) {
  const { locale } = await params;
  if (!isLocale(locale)) return {};
  const company = await getCompany();
  return pageMetadata(locale, company?.seo?.title?.[locale] ?? (locale === "de" ? "Über NexAura" : "About NexAura"), company?.seo?.description?.[locale] ?? company?.introduction[locale] ?? copy[locale].aboutText, { en: "/en/about", de: "/de/about" });
}

export default async function AboutPage({ params }: { params: Promise<{ locale: string }> }) {
  const { locale } = await params;
  if (!isLocale(locale)) notFound();
  const t = copy[locale];
  const company = await getCompany();
  const sections = locale === "de" ? [
    ["Unsere Mission", "Wir helfen Unternehmen, komplexe Herausforderungen mit verständlicher, zweckmäßiger Technologie anzugehen."],
    [t.vision, t.visionText],
    ["Unsere Werte", "Wir setzen auf Klarheit, verantwortungsvolle Entscheidungen und offene Zusammenarbeit."],
    ["Unsere Kompetenzen", "KI und Automatisierung, Cloud, Softwareentwicklung, IT-Beratung sowie UI/UX und digitale Gestaltung."],
    ["Zusammenarbeit und Umsetzung", "Wir klären Ziele und Rahmenbedingungen gemeinsam, arbeiten in nachvollziehbaren Schritten und beziehen Feedback frühzeitig ein."],
    ["Projektablauf", "Wir beginnen mit Anforderungen und Lösungsarchitektur, entwickeln und testen schrittweise und planen Deployment sowie eine mögliche weitere Betreuung gemeinsam."],
    ["International denken", "Wir arbeiten auf Englisch und Deutsch und richten Kommunikation und Projektabläufe auf die Bedürfnisse internationaler Unternehmen aus."],
    ["Warum NexAura?", "Sie erhalten einen Ansprechpartner für Strategie, Gestaltung und technische Umsetzung – mit Fokus auf die Anforderungen Ihres Unternehmens."],
  ] : [
    ["Our mission", "We help businesses address complex challenges with understandable, purposeful technology."],
    [t.vision, t.visionText],
    ["Our values", "We value clarity, responsible decisions and open collaboration."],
    ["Core capabilities", "AI and automation, cloud, software development, IT consulting, and UI/UX and digital design."],
    ["How we collaborate", "We agree on goals and constraints together, work in transparent stages and bring feedback into the process early."],
    ["Delivery approach", "We start with discovery and solution architecture, develop and test in increments, and agree on deployment and any ongoing support together."],
    ["International outlook", "We work in English and German, adapting communication and delivery to the needs of international businesses."],
    ["Why NexAura?", "Bring strategy, design and engineering into one conversation, focused on the needs of your business."],
  ];
  const displaySections = company ? company.sections.map((section) => [section.heading[locale], section.body[locale]]) : sections;
  return <><section className="container page-section"><Label>{t.aboutLabel}</Label><h1>{company?.title[locale] ?? t.aboutTitle}</h1><p className="page-intro">{company?.introduction[locale] ?? t.aboutText}</p><div className="about-body"><p>{company?.overview[locale] ?? t.aboutBody}</p><div className="detail-grid">{displaySections.map(([heading, text]) => <article key={heading}><h2>{heading}</h2><p>{text}</p></article>)}<article><h2>{locale === "de" ? "Branchen und Anwendungsfelder" : "Industries and applications"}</h2><p>{locale === "de" ? "Wir prüfen Anforderungen und mögliche Lösungen im Kontext Ihres Unternehmens, ohne pauschale Branchenkenntnisse vorauszusetzen." : "We examine requirements and potential solutions in the context of your business, without assuming that every industry has the same needs."}</p><Link className="inline-link" href={`/${locale}/industries`}>{locale === "de" ? "Branchen entdecken" : "Explore industries"} ↗</Link></article></div></div></section><Why locale={locale} /><ContactBanner locale={locale} /></>;
}
