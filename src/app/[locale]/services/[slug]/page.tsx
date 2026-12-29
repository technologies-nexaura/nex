import type { Metadata } from "next";
import Link from "next/link";
import { ArrowUpRight } from "lucide-react";
import { notFound } from "next/navigation";
import { ContactBanner, Label } from "@/components/content-blocks";
import { Button } from "@/components/ui/button";
import { copy, isLocale, services, servicePath } from "@/lib/content";
import { serviceBenefits, serviceDetails } from "@/lib/service-details";
import { getProjects } from "@/lib/sanity-content";
import { ProjectCard } from "@/components/project-card";
import { jsonLd, pageMetadata, siteUrl } from "@/lib/seo";
import { BreadcrumbSchema } from "@/components/breadcrumb-schema";

export async function generateStaticParams() {
  return services.flatMap((service) => [{ locale: "en", slug: service.slug }, { locale: "de", slug: service.deSlug }]);
}

export async function generateMetadata({ params }: { params: Promise<{ locale: string; slug: string }> }): Promise<Metadata> {
  const { locale, slug } = await params;
  if (!isLocale(locale)) return {};
  const service = services.find((item) => (locale === "en" ? item.slug : item.deSlug) === slug);
  return service ? pageMetadata(locale, service[locale].title, serviceDetails[service.slug][locale].value, { en: servicePath("en", service), de: servicePath("de", service) }) : {};
}

export default async function ServicePage({ params }: { params: Promise<{ locale: string; slug: string }> }) {
  const { locale, slug } = await params;
  if (!isLocale(locale)) notFound();
  const service = services.find((item) => (locale === "en" ? item.slug : item.deSlug) === slug);
  if (!service) notFound();
  const t = copy[locale];
  const detail = service[locale];
  const full = serviceDetails[service.slug][locale];
  const related = (await getProjects()).filter((project) => project.services.includes(service.slug));
  const labels = locale === "de" ? { problems: "Herausforderungen", capabilities: "Lösungen und Leistungen", technology: "Technologien und Plattformen", cases: "Praktische Anwendungsfälle", process: "Unser Vorgehen", projects: "Passende Konzepte", noProjects: "Für diese Leistung sind noch keine Konzepte oder freigegebenen Kundenprojekte veröffentlicht.", faq: "Häufige Fragen" } : { problems: "Business challenges", capabilities: "Solutions and capabilities", technology: "Technologies and platforms", cases: "Practical use cases", process: "Our delivery process", projects: "Related concepts", noProjects: "No concepts or approved client projects have been published for this service yet.", faq: "Frequently asked questions" };
  const lists = [{ heading: labels.problems, values: full.problems }, { heading: labels.capabilities, values: full.capabilities }, { heading: labels.technology, values: full.technologies }, { heading: labels.cases, values: full.useCases }];
  const base = siteUrl();
  const schema = { "@context": "https://schema.org", "@type": "Service", name: detail.title, description: full.value, provider: { "@type": "Organization", name: "NexAura Technologies" }, ...(base && { url: `${base}${servicePath(locale, service)}` }) };
  return <><BreadcrumbSchema items={[{ name: t.nav[0], path: `/${locale}` }, { name: t.nav[1], path: `/${locale}/services` }, { name: detail.title, path: servicePath(locale, service) }]} /><script type="application/ld+json" dangerouslySetInnerHTML={{ __html: jsonLd(schema) }} /><section className="container page-section"><Link className="back-link" href={`/${locale}/services`}>← {t.nav[1]}</Link><Label>{t.servicePageLabel}</Label><h1>{detail.title}<span className="accent">.</span></h1><p className="page-intro">{full.value}</p><Button asChild><Link href={`/${locale}/contact`}>{t.consultation}<ArrowUpRight size={18} /></Link></Button><div className="detail-grid">{lists.map(({ heading, values }) => <article key={heading}><h2>{heading}</h2><ul className="detail-list">{values.map((value) => <li key={value}>{value}</li>)}</ul></article>)}<article><h2>{labels.process}</h2><p>{full.process}</p></article><article><h2>{locale === "de" ? "Möglicher Nutzen" : "Potential business benefits"}</h2><p>{serviceBenefits[service.slug][locale]}</p></article><article><h2>{labels.faq}</h2>{full.faq.map((item) => <details className="faq-item" key={item.question}><summary>{item.question}</summary><p>{item.answer}</p></details>)}</article></div><div className="related-projects"><h2>{labels.projects}</h2>{related.length ? <div className="project-grid">{related.map((project) => <ProjectCard key={project.slug} project={project} locale={locale} />)}</div> : <p>{labels.noProjects}</p>}</div><div className="other-services">{services.filter((item) => item.slug !== service.slug).slice(0, 3).map((item) => <Link key={item.slug} href={servicePath(locale, item)}>{item[locale].title} <ArrowUpRight size={16} /></Link>)}</div></section><ContactBanner locale={locale} /></>;
}
