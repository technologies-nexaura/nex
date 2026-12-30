import Link from "next/link";
import Image from "next/image";
import { notFound } from "next/navigation";
import { ContactBanner, Label } from "@/components/content-blocks";
import { isLocale, locales, services, servicePath } from "@/lib/content";
import { projects } from "@/lib/projects";
import { getProjects } from "@/lib/sanity-content";
import { jsonLd, pageMetadata, siteUrl } from "@/lib/seo";
import { BreadcrumbSchema } from "@/components/breadcrumb-schema";
import { ProjectVisual } from "@/components/project-visual";

export function generateStaticParams() {
  return locales.flatMap((locale) => projects.map((project) => ({ locale, slug: project.slug })));
}

export async function generateMetadata({ params }: { params: Promise<{ locale: string; slug: string }> }) {
  const { locale, slug } = await params;
  const project = (await getProjects()).find((item) => item.slug === slug);
  if (!isLocale(locale) || !project) return {};
  return pageMetadata(locale, project.seo?.title?.[locale] ?? project.content[locale].title, project.seo?.description?.[locale] ?? project.content[locale].description, { en: `/en/projects/${slug}`, de: `/de/projects/${slug}` });
}

export default async function ProjectPage({ params }: { params: Promise<{ locale: string; slug: string }> }) {
  const { locale, slug } = await params;
  const project = (await getProjects()).find((item) => item.slug === slug);
  if (!isLocale(locale) || !project) notFound();
  const content = project.content[locale];
  const illustrative = project.type === "concept" || project.type === "prototype";
  const sections = locale === "de" ? [["Herausforderung", content.challenge], [illustrative ? "Vorgeschlagene Lösung" : "Lösung", content.solution], [illustrative ? "Mögliche Umsetzung" : "Umsetzung", content.implementation], ["Technologien", content.technologies.join(" · ")], [illustrative ? "Einordnung" : "Ergebnisse", content.outcomes]] : [["Business challenge", content.challenge], [illustrative ? "Proposed solution" : "Solution", content.solution], [illustrative ? "Possible implementation" : "Implementation", content.implementation], ["Technologies", content.technologies.join(" · ")], [illustrative ? "Project context" : "Outcomes", content.outcomes]];
  if (content.architecture) sections.push([locale === "de" ? "Architekturüberblick" : "Architecture overview", content.architecture]);
  if (content.features?.length) sections.push([locale === "de" ? "Funktionen" : "Key features", content.features.join(" · ")]);
  if (content.applications?.length) sections.push([locale === "de" ? "Mögliche Anwendungen" : "Potential applications", content.applications.join(" · ")]);
  const base = siteUrl();
  const structured = { "@context": "https://schema.org", "@type": "CreativeWork", name: content.title, description: content.description, inLanguage: locale, ...(base && { url: `${base}/${locale}/projects/${slug}` }) };
  return <><BreadcrumbSchema items={[{ name: locale === "de" ? "Startseite" : "Home", path: `/${locale}` }, { name: locale === "de" ? "Projekte" : "Projects", path: `/${locale}/projects` }, { name: content.title, path: `/${locale}/projects/${slug}` }]} /><script type="application/ld+json" dangerouslySetInnerHTML={{ __html: jsonLd(structured) }} /><section className="container page-section"><Link className="back-link" href={`/${locale}/projects`}>← {locale === "de" ? "Projekte" : "Projects"}</Link><Label>{project.type === "concept" ? (locale === "de" ? "KONZEPT – KEIN KUNDENPROJEKT" : "CONCEPT – NOT CLIENT WORK") : project.type === "internal" ? (locale === "de" ? "INTERNES PROJEKT" : "INTERNAL PROJECT") : project.type === "prototype" ? (locale === "de" ? "EXPERIMENTELLER PROTOTYP" : "EXPERIMENTAL PROTOTYPE") : (locale === "de" ? "KUNDENPROJEKT" : "CLIENT PROJECT")}</Label><h1>{content.title}</h1><p className="page-intro">{content.description}</p><div className="project-detail-preview">{project.images?.length ? project.images.map((image) => <Image key={image.src} src={image.src} alt={image.alt[locale]} width={900} height={500} className="project-detail-image" />) : <ProjectVisual project={project} locale={locale} />}</div><div className="detail-grid">{sections.map(([title, text]) => <article key={title}><h2>{title}</h2><p>{text}</p></article>)}</div><div className="other-services">{services.filter((service) => project.services.includes(service.slug)).map((service) => <Link key={service.slug} href={servicePath(locale, service)}>{service[locale].title} ↗</Link>)}</div></section><ContactBanner locale={locale} /></>;
}
