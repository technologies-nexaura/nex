import Link from "next/link";
import Image from "next/image";
import { notFound } from "next/navigation";
import { ContactBanner, Label } from "@/components/content-blocks";
import { isLocale, locales, services, servicePath } from "@/lib/content";
import { projects } from "@/lib/projects";
import { pageMetadata } from "@/lib/seo";

export function generateStaticParams() {
  return locales.flatMap((locale) => projects.map((project) => ({ locale, slug: project.slug })));
}

export async function generateMetadata({ params }: { params: Promise<{ locale: string; slug: string }> }) {
  const { locale, slug } = await params;
  const project = projects.find((item) => item.slug === slug);
  if (!isLocale(locale) || !project) return {};
  return pageMetadata(locale, project.content[locale].title, project.content[locale].description, { en: `/en/projects/${slug}`, de: `/de/projects/${slug}` });
}

export default async function ProjectPage({ params }: { params: Promise<{ locale: string; slug: string }> }) {
  const { locale, slug } = await params;
  const project = projects.find((item) => item.slug === slug);
  if (!isLocale(locale) || !project) notFound();
  const content = project.content[locale];
  const sections = locale === "de" ? [["Herausforderung", content.challenge], ["Vorgeschlagene Lösung", content.solution], ["Technologien", content.technologies.join(" · ")], ["Ergebnisse", content.outcomes]] : [["Business challenge", content.challenge], ["Proposed solution", content.solution], ["Technologies", content.technologies.join(" · ")], ["Outcomes", content.outcomes]];
  return <><section className="container page-section"><Link className="back-link" href={`/${locale}/projects`}>← {locale === "de" ? "Projekte" : "Projects"}</Link><Label>{project.type === "concept" ? (locale === "de" ? "KONZEPT – KEIN KUNDENPROJEKT" : "CONCEPT – NOT CLIENT WORK") : project.type === "internal" ? (locale === "de" ? "INTERNE DEMONSTRATION" : "INTERNAL DEMONSTRATION") : (locale === "de" ? "KUNDENPROJEKT" : "CLIENT PROJECT")}</Label><h1>{content.title}</h1><p className="page-intro">{content.description}</p>{project.images?.map((image) => <Image key={image.src} src={image.src} alt={image.alt[locale]} width={900} height={500} className="project-detail-image" />)}<div className="detail-grid">{sections.map(([title, text]) => <article key={title}><h2>{title}</h2><p>{text}</p></article>)}</div><div className="other-services">{services.filter((service) => project.services.includes(service.slug)).map((service) => <Link key={service.slug} href={servicePath(locale, service)}>{service[locale].title} ↗</Link>)}</div></section><ContactBanner locale={locale} /></>;
}
