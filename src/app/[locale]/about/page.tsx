import { notFound } from "next/navigation";
import { ContactBanner, Label, Why } from "@/components/content-blocks";
import { copy, isLocale } from "@/lib/content";
import { pageMetadata } from "@/lib/seo";

export async function generateMetadata({ params }: { params: Promise<{ locale: string }> }) {
  const { locale } = await params;
  if (!isLocale(locale)) return {};
  return pageMetadata(locale, locale === "de" ? "Über NexAura" : "About NexAura", copy[locale].aboutText, { en: "/en/about", de: "/de/about" });
}

export default async function AboutPage({ params }: { params: Promise<{ locale: string }> }) {
  const { locale } = await params;
  if (!isLocale(locale)) notFound();
  const t = copy[locale];
  const sections = locale === "de" ? [
    ["Unsere Mission", "Wir helfen Unternehmen, komplexe Herausforderungen mit verständlicher, zweckmäßiger Technologie anzugehen."],
    [t.vision, t.visionText],
    ["Unsere Kompetenzen", "KI und Automatisierung, Cloud, Softwareentwicklung, IT-Beratung sowie UI/UX und digitale Gestaltung."],
    ["Zusammenarbeit und Umsetzung", "Wir klären Ziele und Rahmenbedingungen gemeinsam, arbeiten in nachvollziehbaren Schritten und beziehen Feedback frühzeitig ein."],
    ["International denken", "Wir arbeiten auf Englisch und Deutsch und richten Kommunikation und Projektabläufe auf die Bedürfnisse internationaler Unternehmen aus."],
    ["Warum NexAura?", "Sie erhalten einen Ansprechpartner für Strategie, Gestaltung und technische Umsetzung – mit Fokus auf die Anforderungen Ihres Unternehmens."],
  ] : [
    ["Our mission", "We help businesses address complex challenges with understandable, purposeful technology."],
    [t.vision, t.visionText],
    ["Core capabilities", "AI and automation, cloud, software development, IT consulting, and UI/UX and digital design."],
    ["How we collaborate", "We agree on goals and constraints together, work in transparent stages and bring feedback into the process early."],
    ["International outlook", "We work in English and German, adapting communication and delivery to the needs of international businesses."],
    ["Why NexAura?", "Bring strategy, design and engineering into one conversation, focused on the needs of your business."],
  ];
  return <><section className="container page-section"><Label>{t.aboutLabel}</Label><h1>{t.aboutTitle}</h1><p className="page-intro">{t.aboutText}</p><div className="about-body"><p>{t.aboutBody}</p><div className="detail-grid">{sections.map(([heading, text]) => <article key={heading}><h2>{heading}</h2><p>{text}</p></article>)}</div></div></section><Why locale={locale} /><ContactBanner locale={locale} /></>;
}
