import type { Locale } from "./content";

export type Project = {
  slug: string;
  type: "concept" | "internal" | "prototype" | "client";
  featured?: boolean;
  services: string[];
  images?: { src: string; alt: Record<Locale, string> }[];
  seo?: { title?: Record<Locale, string>; description?: Record<Locale, string> };
  content: Record<Locale, { title: string; category: string; description: string; challenge: string; solution: string; implementation: string; technologies: string[]; outcomes: string; architecture?: string; features?: string[]; applications?: string[] }>;
};

export function filterProjects(projects: Project[], locale: Locale, type: Project["type"] | "all", category: string, technology: string): Project[] {
  return projects.filter((project) => (type === "all" || project.type === type) && (!category || project.content[locale].category === category) && (!technology || project.content[locale].technologies.includes(technology)));
}

export const projects: Project[] = [{
  slug: "knowledge-assistant",
  type: "concept",
  featured: true,
  services: ["ai-solutions", "software-development"],
  content: {
    en: {
      title: "Knowledge assistant concept",
      category: "AI / KNOWLEDGE MANAGEMENT",
      description: "An illustrative concept for finding answers in a business knowledge base.",
      challenge: "Teams often spend time navigating scattered documentation and need a way to identify relevant, current sources.",
      solution: "The proposed concept combines document retrieval, source references and a review-oriented interface. It is a design scenario, not a delivered client project.",
      implementation: "A possible implementation would index approved documents, retrieve relevant passages and show citations for human review.",
      architecture: "A proposed pipeline connects approved document sources to an indexing service, permission-aware retrieval and a review interface with citations. Access controls and document updates would be designed during discovery.",
      features: ["Search approved documents", "Show sources alongside suggested answers", "Support human review and access controls"],
      applications: ["Finding internal policies", "Exploring product documentation", "Supporting knowledge discovery for service teams"],
      technologies: ["Retrieval-augmented generation", "Access-controlled knowledge sources", "Web interface"],
      outcomes: "No measured outcomes: this is an illustrative concept, not a deployed product.",
    },
    de: {
      title: "Konzept eines Wissensassistenten",
      category: "KI / WISSENSMANAGEMENT",
      description: "Ein beispielhaftes Konzept für die Suche nach Antworten in einer Wissensbasis.",
      challenge: "Teams suchen häufig in verteilten Dokumenten und benötigen einen Weg zu relevanten, aktuellen Quellen.",
      solution: "Das vorgeschlagene Konzept verbindet Dokumentensuche, Quellenangaben und eine prüfbare Oberfläche. Es handelt sich nicht um ein umgesetztes Kundenprojekt.",
      implementation: "Eine mögliche Umsetzung würde freigegebene Dokumente indexieren, relevante Textstellen abrufen und Quellen zur menschlichen Prüfung anzeigen.",
      architecture: "Eine mögliche Architektur verbindet freigegebene Dokumentenquellen mit Indexierung, berechtigungsabhängiger Suche und einer Oberfläche zur Prüfung von Antworten und Quellen. Zugriffsrechte und Dokumentenaktualisierungen würden in der Analysephase geplant.",
      features: ["Freigegebene Dokumente durchsuchen", "Quellen zu Antwortvorschlägen anzeigen", "Menschliche Prüfung und Zugriffskontrollen unterstützen"],
      applications: ["Interne Richtlinien finden", "Produktdokumentation durchsuchen", "Serviceteams bei der Wissenssuche unterstützen"],
      technologies: ["Retrieval-Augmented Generation", "Zugriffsgeschützte Wissensquellen", "Weboberfläche"],
      outcomes: "Keine gemessenen Ergebnisse: Dies ist ein illustratives Konzept, kein eingesetztes Produkt.",
    },
  },
}, {
  slug: "job-search-platform", type: "concept", services: ["ai-solutions", "software-development", "media-design"],
  content: {
    en: { title: "Job search platform concept", category: "AI / PRODUCT DESIGN", description: "A proposed job-search experience that helps candidates organize opportunities.", challenge: "Job seekers may need to compare vacancies and track applications across multiple sources.", solution: "A concept for a searchable workspace with candidate-controlled preferences and saved opportunities.", implementation: "A possible approach combines structured listings, search filters and optional AI-assisted summaries that users can review.", technologies: ["Search and filtering", "AI-assisted summaries", "Web interface"], outcomes: "Illustrative concept only; no client delivery or measured outcomes." },
    de: { title: "Konzept einer Jobsuchplattform", category: "KI / PRODUKTDESIGN", description: "Ein vorgeschlagenes Sucherlebnis, das Bewerbenden hilft, Stellenangebote zu organisieren.", challenge: "Bewerbende müssen Stellenangebote häufig über mehrere Quellen hinweg vergleichen und ihre Bewerbungen nachhalten.", solution: "Ein Konzept für einen durchsuchbaren Arbeitsbereich mit selbst festgelegten Präferenzen und gespeicherten Angeboten.", implementation: "Ein möglicher Ansatz verbindet strukturierte Stellenangebote, Suchfilter und optional KI-gestützte Zusammenfassungen zur Überprüfung.", technologies: ["Suche und Filter", "KI-gestützte Zusammenfassungen", "Weboberfläche"], outcomes: "Nur ein illustratives Konzept; keine Kundenlieferung oder gemessenen Ergebnisse." },
  },
}, {
  slug: "process-automation", type: "concept", services: ["ai-automation", "software-development"],
  content: {
    en: { title: "Business process automation concept", category: "AUTOMATION / WORKFLOWS", description: "A proposed workflow for routing requests and managing exceptions.", challenge: "Manual handoffs can make incoming requests hard to track and prioritize.", solution: "A concept for classifying requests, proposing a routing decision and involving staff when review is needed.", implementation: "A possible design connects an intake form to workflow rules, approval queues and an audit-friendly activity history.", technologies: ["Workflow orchestration", "APIs and integration", "Human review"], outcomes: "Illustrative concept only; no client delivery or measured outcomes." },
    de: { title: "Konzept zur Prozessautomatisierung", category: "AUTOMATISIERUNG / WORKFLOWS", description: "Ein vorgeschlagener Ablauf zur Verteilung von Anfragen und Bearbeitung von Ausnahmen.", challenge: "Manuelle Übergaben können die Nachverfolgung und Priorisierung eingehender Anfragen erschweren.", solution: "Ein Konzept zur Klassifizierung und vorgeschlagenen Weiterleitung von Anfragen mit menschlicher Prüfung bei Bedarf.", implementation: "Ein möglicher Entwurf verbindet ein Eingabeformular mit Prozessregeln, Freigabewarteschlangen und einem nachvollziehbaren Verlauf.", technologies: ["Workflow-Orchestrierung", "APIs und Integration", "Menschliche Prüfung"], outcomes: "Nur ein illustratives Konzept; keine Kundenlieferung oder gemessenen Ergebnisse." },
  },
}, {
  slug: "cloud-modernisation", type: "concept", services: ["cloud-solutions", "it-consulting"],
  content: {
    en: { title: "Cloud modernisation concept", category: "CLOUD / INFRASTRUCTURE", description: "An illustrative migration plan for an existing business application.", challenge: "An application with manually managed infrastructure can be difficult to change and operate consistently.", solution: "A proposed staged migration with repeatable environments, monitoring and a rollback plan.", implementation: "A possible approach documents dependencies, defines infrastructure as code and validates the transition in stages.", technologies: ["Infrastructure as code", "Deployment pipelines", "Monitoring"], outcomes: "Illustrative concept only; no migration performed or outcomes measured." },
    de: { title: "Konzept zur Cloud-Modernisierung", category: "CLOUD / INFRASTRUKTUR", description: "Ein beispielhafter Migrationsplan für eine bestehende Geschäftsanwendung.", challenge: "Eine Anwendung mit manuell verwalteter Infrastruktur lässt sich möglicherweise nur schwer konsistent ändern und betreiben.", solution: "Eine vorgeschlagene schrittweise Migration mit reproduzierbaren Umgebungen, Überwachung und Rückfallplan.", implementation: "Ein möglicher Ansatz dokumentiert Abhängigkeiten, definiert Infrastruktur als Code und überprüft die Umstellung in Etappen.", technologies: ["Infrastructure as Code", "Deployment-Pipelines", "Überwachung"], outcomes: "Nur ein illustratives Konzept; keine Migration durchgeführt oder Ergebnisse gemessen." },
  },
}, {
  slug: "ecommerce-platform", type: "concept", services: ["software-development", "media-design"],
  content: {
    en: { title: "E-commerce platform concept", category: "COMMERCE / DIGITAL PRODUCT", description: "A proposed storefront and operational interface for an online retailer.", challenge: "Disconnected product information and ordering workflows can make a storefront harder to maintain.", solution: "A concept for a responsive storefront connected to a manageable product catalogue.", implementation: "A possible design combines product search, accessible customer journeys and integrations with existing inventory systems.", technologies: ["Responsive web interface", "Product catalogue", "APIs and integration"], outcomes: "Illustrative concept only; no client delivery or measured outcomes." },
    de: { title: "Konzept einer E-Commerce-Plattform", category: "HANDEL / DIGITALES PRODUKT", description: "Ein vorgeschlagener Onlineshop mit Verwaltungsoberfläche für den digitalen Handel.", challenge: "Getrennte Produktinformationen und Bestellabläufe können die Pflege eines Onlineshops erschweren.", solution: "Ein Konzept für einen responsiven Shop mit angebundenem, verwaltbarem Produktkatalog.", implementation: "Ein möglicher Entwurf verbindet Produktsuche, barrierebewusste Kaufabläufe und Schnittstellen zu bestehenden Bestandssystemen.", technologies: ["Responsive Weboberfläche", "Produktkatalog", "APIs und Integration"], outcomes: "Nur ein illustratives Konzept; keine Kundenlieferung oder gemessenen Ergebnisse." },
  },
}];
