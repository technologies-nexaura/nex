import Link from "next/link";
import { ArrowDown, ArrowUpRight } from "lucide-react";
import { notFound } from "next/navigation";
import { ContactBanner, Label, SectionHeading, Why } from "@/components/content-blocks";
import { HeroArt } from "@/components/hero-art";
import { Reveal } from "@/components/reveal";
import { ServiceCards } from "@/components/service-cards";
import { Button } from "@/components/ui/button";
import { copy, isLocale } from "@/lib/content";

export default async function HomePage({ params }: { params: Promise<{ locale: string }> }) {
  const { locale } = await params;
  if (!isLocale(locale)) notFound();
  const t = copy[locale];
  return <>
    <section className="hero container"><div className="hero-grid"><div className="hero-copy"><Label>{t.eyebrow}</Label><h1>{t.hero} <span>{t.heroAccent}</span></h1><p>{t.heroText}</p><div className="hero-actions"><Button asChild><Link href={`/${locale}/contact`}>{t.heroCta}<ArrowUpRight size={18} /></Link></Button><Link className="inline-link" href={`/${locale}/services`}>{t.explore}<ArrowDown size={16} /></Link></div></div><HeroArt /></div><div className="hero-bottom"><span>AI & AUTOMATION <b aria-hidden="true">✳</b> CLOUD <b aria-hidden="true">✳</b> SOFTWARE</span><span>{locale === "de" ? "MEHR ENTDECKEN" : "SCROLL TO EXPLORE"} ↓</span></div></section>
    <div className="ticker"><div>{t.ticker} <span aria-hidden="true">✳</span> <span aria-hidden="true">{t.ticker} ✳ {t.ticker}</span></div></div>
    <section className="section-pad container"><Reveal><SectionHeading label={t.servicesLabel} title={t.servicesTitle} description={t.servicesText} /><ServiceCards locale={locale} /><Link className="inline-link all-services" href={`/${locale}/services`}>{t.allServices} <ArrowUpRight size={17} /></Link></Reveal></section>
    <Why locale={locale} />
    <section className="section-pad container"><Reveal><SectionHeading label={t.processLabel} title={t.processTitle} /><div className="process-grid">{t.steps.map(([number, title, text]) => <article key={number}><span>{number} / 04</span><h3>{title}</h3><p>{text}</p></article>)}</div></Reveal></section>
    <ContactBanner locale={locale} />
  </>;
}
