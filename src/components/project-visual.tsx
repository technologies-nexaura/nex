import { Cloud, Search, ShoppingBag, Workflow } from "lucide-react";
import type { Locale } from "@/lib/content";
import type { Project } from "@/lib/projects";
import { ConceptVisual } from "@/components/concept-visual";

export function ProjectVisual({ project, locale }: { project: Project; locale: Locale }) {
  if (project.type === "concept" && project.slug === "knowledge-assistant") return <ConceptVisual locale={locale} />;
  const Icon = project.slug === "job-search-platform" ? Search : project.slug === "process-automation" ? Workflow : project.slug === "cloud-modernisation" ? Cloud : project.slug === "ecommerce-platform" ? ShoppingBag : Workflow;
  return <div className="project-preview">
    <span className="project-preview-label">{locale === "de" ? "ILLUSTRATIVE VORSCHAU" : "ILLUSTRATIVE PREVIEW"}</span>
    <div className="project-preview-window" aria-hidden="true">
      <div className="project-preview-bar"><i /><i /><i /></div>
      <div className="project-preview-layout">
        <div className="project-preview-sidebar"><i /><i /><i /><i /></div>
        <div className="project-preview-content">
          <div className="project-preview-icon"><Icon size={28} strokeWidth={1.4} /></div>
          <div className="project-preview-lines"><i /><i /><i /></div>
          <div className="project-preview-panels"><span /><span /><span /></div>
        </div>
      </div>
    </div>
  </div>;
}
