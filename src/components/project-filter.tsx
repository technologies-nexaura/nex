"use client";

import { useState } from "react";
import type { Locale } from "@/lib/content";
import type { Project } from "@/lib/projects";
import { ProjectCard } from "./project-card";

export function ProjectFilter({ projects, locale }: { projects: Project[]; locale: Locale }) {
  const [filter, setFilter] = useState<"all" | Project["type"]>("all");
  const [category, setCategory] = useState("");
  const [technology, setTechnology] = useState("");
  const labels = locale === "de" ? ["Alle", "Kundenprojekte", "Interne Projekte", "Konzepte", "Experimentelle Prototypen"] : ["All", "Client projects", "Internal projects", "Concept projects", "Experimental prototypes"];
  const categories = Array.from(new Set(projects.map((project) => project.content[locale].category)));
  const technologies = Array.from(new Set(projects.flatMap((project) => project.content[locale].technologies))).sort();
  const visible = projects.filter((project) => (filter === "all" || project.type === filter) && (!category || project.content[locale].category === category) && (!technology || project.content[locale].technologies.includes(technology)));
  return <><div className="project-filters" role="group" aria-label={locale === "de" ? "Projekte filtern" : "Filter projects"}>{(["all", "client", "internal", "concept", "prototype"] as const).map((value, index) => <button key={value} type="button" aria-pressed={filter === value} onClick={() => setFilter(value)}>{labels[index]}</button>)}<label className="project-category">{locale === "de" ? "Kategorie" : "Category"} <select value={category} onChange={(event) => setCategory(event.target.value)}><option value="">{locale === "de" ? "Alle Kategorien" : "All categories"}</option>{categories.map((value) => <option key={value} value={value}>{value}</option>)}</select></label><label className="project-category">{locale === "de" ? "Technologie" : "Technology"} <select value={technology} onChange={(event) => setTechnology(event.target.value)}><option value="">{locale === "de" ? "Alle Technologien" : "All technologies"}</option>{technologies.map((value) => <option key={value} value={value}>{value}</option>)}</select></label></div>{visible.length ? <div className="project-grid">{visible.map((project) => <ProjectCard key={project.slug} project={project} locale={locale} />)}</div> : <p>{locale === "de" ? "In dieser Kategorie sind noch keine Projekte veröffentlicht." : "No projects have been published in this category yet."}</p>}</>;
}
