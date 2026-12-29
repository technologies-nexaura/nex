import Link from "next/link";
import Image from "next/image";
import { ArrowUpRight } from "lucide-react";
import type { Locale } from "@/lib/content";
import type { Project } from "@/lib/projects";
import { ConceptVisual } from "@/components/concept-visual";

export function ProjectCard({ project, locale, showcase = false }: { project: Project; locale: Locale; showcase?: boolean }) {
  const content = project.content[locale];
  const image = project.images?.[0];
  const label = project.type === "concept" ? (locale === "de" ? "KONZEPT – KEIN KUNDENPROJEKT" : "CONCEPT – NOT CLIENT WORK") : project.type === "internal" ? (locale === "de" ? "INTERNES PROJEKT" : "INTERNAL PROJECT") : project.type === "prototype" ? (locale === "de" ? "EXPERIMENTELLER PROTOTYP" : "EXPERIMENTAL PROTOTYPE") : (locale === "de" ? "KUNDENPROJEKT" : "CLIENT PROJECT");
  return <Link className="project-card" href={`/${locale}/projects/${project.slug}`}>
    {image ? <Image className="project-card-image" src={image.src} alt={image.alt[locale]} width={900} height={500} /> : showcase && project.type === "concept" && project.slug === "knowledge-assistant" ? <ConceptVisual locale={locale} /> : <div className="project-visual" aria-hidden="true"><span>✳</span><i /><i /><i /></div>}
    <div className="project-card-content"><span className="project-label">{project.featured && (locale === "de" ? "AUSGEWÄHLT / " : "FEATURED / ")}{label} / {content.category}</span><h3>{content.title}</h3><p>{content.description}</p><span className="inline-link">{locale === "de" ? "Projekt ansehen" : "Explore project"} <ArrowUpRight size={16} /></span></div>
  </Link>;
}
