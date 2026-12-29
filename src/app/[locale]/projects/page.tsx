import { notFound } from "next/navigation";
import { ContactBanner, Label } from "@/components/content-blocks";
import { ProjectCard } from "@/components/project-card";
import { isLocale } from "@/lib/content";
import { projects } from "@/lib/projects";
import { pageMetadata } from "@/lib/seo";

export async function generateMetadata({ params }: { params: Promise<{ locale: string }> }) {
  const { locale } = await params;
  if (!isLocale(locale)) return {};
  return pageMetadata(locale, locale === "de" ? "Projekte und Konzepte" : "Projects and concepts", locale === "de" ? "Entdecken Sie Konzepte und künftig veröffentlichte Projekte von NexAura Technologies." : "Explore concepts and future project stories from NexAura Technologies.", { en: "/en/projects", de: "/de/projects" });
}

export default async function ProjectsPage({ params }: { params: Promise<{ locale: string }> }) {
  const { locale } = await params;
  if (!isLocale(locale)) notFound();
  return <><section className="container page-section"><Label>{locale === "de" ? "PROJEKTE UND KONZEPTE" : "PROJECTS AND CONCEPTS"}</Label><h1>{locale === "de" ? "Ideen greifbar machen." : "Ideas made tangible."}</h1><p className="page-intro">{locale === "de" ? "Entdecken Sie illustrative Konzepte. Verifizierte Kundenprojekte ergänzen wir nur mit entsprechender Freigabe." : "Explore illustrative concepts. Verified client work will only be added with permission."}</p><div className="project-grid">{projects.map((project) => <ProjectCard key={project.slug} project={project} locale={locale} />)}</div></section><ContactBanner locale={locale} /></>;
}
