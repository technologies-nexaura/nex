import type { Locale } from "./content";

export type Project = {
  slug: string;
  type: "concept" | "internal" | "client";
  services: string[];
  images?: { src: string; alt: Record<Locale, string> }[];
  content: Record<Locale, { title: string; category: string; description: string; challenge: string; solution: string; technologies: string[]; outcomes: string }>;
};

export const projects: Project[] = [{
  slug: "knowledge-assistant",
  type: "concept",
  services: ["ai-solutions", "software-development"],
  content: {
    en: {
      title: "Knowledge assistant concept",
      category: "AI / KNOWLEDGE MANAGEMENT",
      description: "An illustrative concept for finding answers in a business knowledge base.",
      challenge: "Teams often spend time navigating scattered documentation and need a way to identify relevant, current sources.",
      solution: "The proposed concept combines document retrieval, source references and a review-oriented interface. It is a design scenario, not a delivered client project.",
      technologies: ["Retrieval-augmented generation", "Access-controlled knowledge sources", "Web interface"],
      outcomes: "No measured outcomes: this is an illustrative concept, not a deployed product.",
    },
    de: {
      title: "Konzept eines Wissensassistenten",
      category: "KI / WISSENSMANAGEMENT",
      description: "Ein beispielhaftes Konzept für die Suche nach Antworten in einer Wissensbasis.",
      challenge: "Teams suchen häufig in verteilten Dokumenten und benötigen einen Weg zu relevanten, aktuellen Quellen.",
      solution: "Das vorgeschlagene Konzept verbindet Dokumentensuche, Quellenangaben und eine prüfbare Oberfläche. Es handelt sich nicht um ein umgesetztes Kundenprojekt.",
      technologies: ["Retrieval-Augmented Generation", "Zugriffsgeschützte Wissensquellen", "Weboberfläche"],
      outcomes: "Keine gemessenen Ergebnisse: Dies ist ein illustratives Konzept, kein eingesetztes Produkt.",
    },
  },
}];
