import Link from "next/link";
import { ArrowDown, ArrowUpRight } from "lucide-react";
import { notFound } from "next/navigation";
import { ContactBanner, Label, SectionHeading, Why } from "@/components/content-blocks";
import { HeroArt } from "@/components/hero-art";
import { Reveal } from "@/components/reveal";
import { ServiceCards } from "@/components/service-cards";
import { Button } from "@/components/ui/button";
import { copy, isLocale } from "@/lib/content";
import { getProjects } from "@/lib/sanity-content";
import { ProjectCard } from "@/components/project-card";
import { pageMetadata } from "@/lib/seo";

export async function generateMetadata({ params }: { params: Promise<{ locale: string }> }) {
  const { locale } = await params;
  if (!isLocale(locale)) return {};
  return pageMetadata(locale, locale === "de" ? "KI, Cloud und Software" : "AI, Cloud and Software", locale === "de" ? "KI, Cloud und individuelle Software für Unternehmen, die ihre digitale Zukunft gestalten." : "AI, cloud and custom software for businesses building their digital future.", { en: "/en", de: "/de" });
}

export default async function HomePage({ params }: { params: Promise<{ locale: string }> }) {
  const { locale } = await params;
  if (!isLocale(locale)) notFound();
  const t = copy[locale];
  const de = locale === "de";
  const featuredProject = (await getProjects()).find((project) => project.type !== "client");
  return <>
    <section className="hero container"><div className="hero-grid"><div className="hero-copy"><Label>{t.eyebrow}</Label><h1>{t.hero} <span>{t.heroAccent}</span></h1><p>{t.heroText}</p><div className="hero-actions"><Button asChild><Link href={`/${locale}/contact`}>{t.heroCta}<ArrowUpRight size={18} /></Link></Button><Link className="inline-link" href={`/${locale}/services`}>{t.explore}<ArrowDown size={16} /></Link></div></div><HeroArt /></div><div className="hero-bottom"><span>AI & AUTOMATION <b aria-hidden="true">✳</b> CLOUD <b aria-hidden="true">✳</b> SOFTWARE</span><span>{locale === "de" ? "MEHR ENTDECKEN" : "SCROLL TO EXPLORE"} ↓</span></div></section>
    <div className="ticker"><div>{t.ticker} <span aria-hidden="true">✳</span> <span aria-hidden="true">{t.ticker} ✳ {t.ticker}</span></div></div>
    <section className="section-pad container"><Reveal><SectionHeading label={t.servicesLabel} title={t.servicesTitle} description={t.servicesText} /><ServiceCards locale={locale} /><Link className="inline-link all-services" href={`/${locale}/services`}>{t.allServices} <ArrowUpRight size={17} /></Link></Reveal></section>
    <section className="technology-band"><div className="container technology-inner"><div><Label>{de ? "TECHNOLOGIE MIT ZIEL" : "TECHNOLOGY WITH PURPOSE"}</Label><h2>{de ? "Die richtigen Werkzeuge für Ihre Herausforderung." : "The right tools for your challenge."}</h2><p>{de ? "Von der Konzeption bis zum Betrieb wählen wir Technologien passend zu Ihren Anforderungen und bestehenden Systemen." : "From discovery to delivery, we select technology around your requirements and existing systems."}</p></div><div className="tech-tags">{["AI & LLMs", "Cloud & DevOps", "React & Next.js", "APIs & Integration", "UI / UX"].map((item) => <span key={item}>{item}</span>)}</div></div></section>
    <Why locale={locale} />
    <section className="section-pad container"><Reveal><SectionHeading label={t.processLabel} title={t.processTitle} /><div className="process-grid">{t.steps.map(([number, title, text]) => <article key={number}><span>{number} / 04</span><h3>{title}</h3><p>{text}</p></article>)}</div></Reveal></section>
    {featuredProject && <section className="section-pad container featured-project"><Reveal><SectionHeading label={de ? "KONZEPTE" : "CONCEPT WORK"} title={de ? "Ideen werden greifbar." : "See an idea take shape."} description={de ? "Ein illustratives Konzept – ausdrücklich kein Kundenprojekt." : "An illustrative concept, clearly distinguished from client work."} /><div className="project-grid"><ProjectCard project={featuredProject} locale={locale} /></div><Link className="inline-link all-services" href={`/${locale}/projects`}>{de ? "Alle Projekte und Konzepte" : "Explore projects and concepts"} <ArrowUpRight size={17} /></Link></Reveal></section>}
    <section className="container discovery"><div><h2>{de ? "Lassen Sie uns Ihre Idee besprechen." : "Start with a discovery conversation."}</h2><p>{de ? "Erzählen Sie uns von Ihren Zielen. Wir besprechen gemeinsam mögliche nächste Schritte." : "Tell us about your goals and explore the right next step together."}</p></div><Link className="button button-outline" href={`/${locale}/contact`}>{de ? "Erstgespräch anfragen" : "Request a discovery call"} <ArrowUpRight size={18} /></Link></section>
    <ContactBanner locale={locale} />
  </>;
}
