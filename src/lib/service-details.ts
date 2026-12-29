import type { Locale } from "./content";

type Detail = {
  value: string;
  problems: string[];
  capabilities: string[];
  technologies: string[];
  useCases: string[];
  process: string;
  faq: { question: string; answer: string }[];
};

export const serviceDetails: Record<string, Record<Locale, Detail>> = {
  "ai-solutions": {
    en: {
      value: "Make knowledge easier to find and decisions better informed with AI designed around your workflows.",
      problems: ["Information is scattered across documents and systems.", "Teams need useful answers without losing control of sensitive data."],
      capabilities: ["AI opportunity assessment and prototyping", "Knowledge retrieval and AI-assisted applications", "Evaluation, human oversight and system integration"],
      technologies: ["Large language models", "Retrieval-augmented generation", "APIs and data pipelines"],
      useCases: ["Search an approved internal knowledge base with source references.", "Help support teams draft responses for human review."],
      process: "We identify a narrow use case, assess data access and risks, prototype, evaluate results with your team, and agree on a path to deployment.",
      faq: [{ question: "Can AI use our existing documents?", answer: "Often, yes. We first review data quality, access permissions and the appropriate approach before connecting a knowledge source." }, { question: "Will people remain in control?", answer: "We design review and escalation steps around the risk of the task; AI output should be evaluated rather than assumed correct." }],
    },
    de: {
      value: "Machen Sie Wissen leichter zugänglich und unterstützen Sie fundierte Entscheidungen mit KI, die zu Ihren Abläufen passt.",
      problems: ["Informationen liegen verteilt in Dokumenten und Systemen.", "Teams brauchen hilfreiche Antworten, ohne die Kontrolle über sensible Daten zu verlieren."],
      capabilities: ["Bewertung von KI-Potenzialen und Prototyping", "Wissenssuche und KI-gestützte Anwendungen", "Evaluierung, menschliche Kontrolle und Systemintegration"],
      technologies: ["Große Sprachmodelle", "Retrieval-Augmented Generation", "APIs und Datenpipelines"],
      useCases: ["Eine freigegebene interne Wissensbasis mit Quellenangaben durchsuchen.", "Serviceteams bei Antwortentwürfen unterstützen, die Menschen prüfen."],
      process: "Wir wählen einen klar abgegrenzten Anwendungsfall, prüfen Datenzugriff und Risiken, entwickeln einen Prototyp und bewerten die Ergebnisse gemeinsam.",
      faq: [{ question: "Kann KI unsere bestehenden Dokumente nutzen?", answer: "Häufig ja. Zunächst prüfen wir Datenqualität, Zugriffsrechte und den geeigneten Ansatz für die Anbindung." }, { question: "Bleibt der Mensch in Kontrolle?", answer: "Prüf- und Eskalationsschritte richten sich nach dem Risiko der Aufgabe. KI-Ergebnisse müssen bewertet werden." }],
    },
  },
  "ai-automation": {
    en: {
      value: "Reduce repetitive work while keeping people in charge of exceptions and important decisions.",
      problems: ["Manual handoffs create delays and inconsistent records.", "Routine requests compete with higher-value work."],
      capabilities: ["Workflow mapping and automation design", "Document classification and data extraction", "Human approvals, monitoring and exception handling"],
      technologies: ["Workflow orchestration", "APIs and webhooks", "Document processing and language models"],
      useCases: ["Route incoming enquiries to the right team with a review step.", "Extract invoice information for staff to verify before entry."],
      process: "We map the current workflow, select a measurable starting point, integrate systems and test exceptions before rollout.",
      faq: [{ question: "Do we have to automate the entire process?", answer: "No. A small, well-defined step is often the best place to begin." }, { question: "What happens when an automation is unsure?", answer: "The workflow can flag exceptions and send them to a person rather than proceeding automatically." }],
    },
    de: {
      value: "Reduzieren Sie Routinearbeit und behalten Sie bei Ausnahmen und wichtigen Entscheidungen die Kontrolle.",
      problems: ["Manuelle Übergaben führen zu Verzögerungen und uneinheitlichen Daten.", "Wiederkehrende Anfragen verdrängen wertschöpfende Aufgaben."],
      capabilities: ["Prozessanalyse und Automatisierungskonzept", "Dokumentenklassifizierung und Datenextraktion", "Freigaben, Überwachung und Ausnahmebehandlung"],
      technologies: ["Workflow-Orchestrierung", "APIs und Webhooks", "Dokumentenverarbeitung und Sprachmodelle"],
      useCases: ["Eingehende Anfragen mit Prüfschritt an das richtige Team weiterleiten.", "Rechnungsdaten extrahieren und vor der Übernahme prüfen lassen."],
      process: "Wir erfassen den bestehenden Ablauf, wählen einen messbaren Einstieg, integrieren Systeme und testen Ausnahmen vor dem Einsatz.",
      faq: [{ question: "Muss der gesamte Prozess automatisiert werden?", answer: "Nein. Ein kleiner, klar definierter Schritt ist oft der beste Anfang." }, { question: "Was passiert bei Unsicherheit?", answer: "Der Ablauf kann Ausnahmen markieren und zur menschlichen Prüfung weiterleiten." }],
    },
  },
  "cloud-solutions": {
    en: {
      value: "Modernize infrastructure with a cloud approach that balances reliability, security and cost.",
      problems: ["Infrastructure changes are slow or hard to reproduce.", "Limited visibility makes operating costs and responsibilities unclear."],
      capabilities: ["Cloud readiness and architecture assessment", "Migration planning and infrastructure automation", "Deployment pipelines, monitoring and operational handover"],
      technologies: ["Cloud infrastructure platforms", "Containers and infrastructure as code", "CI/CD and observability"],
      useCases: ["Plan a phased migration of an existing web application.", "Create repeatable environments for product development."],
      process: "We assess workloads and constraints, design a target architecture, plan migration in stages and validate operations with your team.",
      faq: [{ question: "Do we need to move everything at once?", answer: "No. Migration can be staged around dependencies, business risk and priorities." }, { question: "Can you work with our existing cloud provider?", answer: "We can assess your current environment and agree on an approach suited to the platforms and skills you already use." }],
    },
    de: {
      value: "Modernisieren Sie Ihre Infrastruktur mit einem Cloud-Ansatz, der Zuverlässigkeit, Sicherheit und Kosten berücksichtigt.",
      problems: ["Infrastrukturänderungen sind langsam oder schwer reproduzierbar.", "Fehlende Transparenz erschwert die Kontrolle von Kosten und Zuständigkeiten."],
      capabilities: ["Cloud-Readiness und Architekturbewertung", "Migrationsplanung und Infrastrukturautomatisierung", "Deployment-Pipelines, Monitoring und Betriebsübergabe"],
      technologies: ["Cloud-Infrastrukturplattformen", "Container und Infrastructure as Code", "CI/CD und Observability"],
      useCases: ["Die schrittweise Migration einer bestehenden Webanwendung planen.", "Reproduzierbare Umgebungen für die Produktentwicklung schaffen."],
      process: "Wir prüfen Workloads und Rahmenbedingungen, entwerfen eine Zielarchitektur und planen Migration und Betriebsübergabe in Etappen.",
      faq: [{ question: "Müssen wir alles gleichzeitig migrieren?", answer: "Nein. Die Migration kann anhand von Abhängigkeiten, Risiken und Prioritäten gestaffelt erfolgen." }, { question: "Arbeiten Sie mit unserem bestehenden Cloud-Anbieter?", answer: "Wir können Ihre bestehende Umgebung prüfen und einen passenden Ansatz für vorhandene Plattformen und Kompetenzen abstimmen." }],
    },
  },
  "software-development": {
    en: {
      value: "Build maintainable software that fits your workflows and can evolve with your business.",
      problems: ["Disconnected tools force teams to duplicate work.", "A new product needs a clear path from idea to reliable release."],
      capabilities: ["Product discovery and technical architecture", "Web application and API development", "Integration, testing and ongoing improvement"],
      technologies: ["Web application frameworks", "REST APIs and relational databases", "Cloud deployment and CI/CD"],
      useCases: ["Build a customer portal connected to existing systems.", "Develop an internal dashboard for a specific operational workflow."],
      process: "We define outcomes and priorities, design the architecture, deliver in increments and test with stakeholders throughout.",
      faq: [{ question: "Can you integrate existing software?", answer: "Where documented interfaces and appropriate access are available, integration can be part of the project scope." }, { question: "Who owns the code?", answer: "Ownership, handover and maintenance terms should be agreed in the project contract before work starts." }],
    },
    de: {
      value: "Entwickeln Sie wartbare Software, die zu Ihren Abläufen passt und mit Ihrem Unternehmen wachsen kann.",
      problems: ["Getrennte Werkzeuge verursachen doppelte Arbeit.", "Ein neues Produkt braucht einen klaren Weg von der Idee zur zuverlässigen Veröffentlichung."],
      capabilities: ["Produktfindung und technische Architektur", "Entwicklung von Webanwendungen und APIs", "Integration, Tests und kontinuierliche Verbesserung"],
      technologies: ["Frameworks für Webanwendungen", "REST-APIs und relationale Datenbanken", "Cloud-Deployment und CI/CD"],
      useCases: ["Ein Kundenportal mit bestehenden Systemen verbinden.", "Ein internes Dashboard für einen konkreten Geschäftsprozess entwickeln."],
      process: "Wir definieren Ziele und Prioritäten, entwerfen die Architektur und liefern schrittweise mit regelmäßigen Tests und Abstimmungen.",
      faq: [{ question: "Können bestehende Anwendungen integriert werden?", answer: "Wenn dokumentierte Schnittstellen und passende Zugriffsrechte vorhanden sind, kann die Integration Teil des Projekts sein." }, { question: "Wem gehört der Quellcode?", answer: "Eigentum, Übergabe und Wartung sollten vor Projektbeginn vertraglich vereinbart werden." }],
    },
  },
  "it-consulting": {
    en: {
      value: "Turn complex technology choices into a practical roadmap aligned with your business priorities.",
      problems: ["Competing initiatives make it difficult to decide what to do first.", "Legacy systems and undocumented dependencies increase delivery risk."],
      capabilities: ["Architecture and application assessment", "Technology selection and modernization planning", "Delivery roadmap and risk identification"],
      technologies: ["Architecture documentation", "Cloud and integration patterns", "Security and operational requirements"],
      useCases: ["Evaluate options before replacing a legacy application.", "Prioritize a cloud modernization roadmap."],
      process: "We interview stakeholders, review the current landscape, compare options and document recommendations and trade-offs.",
      faq: [{ question: "Can consulting start before a project is defined?", answer: "Yes. Discovery can help clarify the problem, constraints and possible next steps." }, { question: "Will recommendations fit our existing team?", answer: "We consider your team's skills, operational responsibilities and budget when evaluating options." }],
    },
    de: {
      value: "Machen Sie aus komplexen Technologieentscheidungen eine praxisnahe Roadmap für Ihre Geschäftsziele.",
      problems: ["Konkurrierende Initiativen erschweren die Priorisierung.", "Altsysteme und undokumentierte Abhängigkeiten erhöhen Projektrisiken."],
      capabilities: ["Bewertung von Architektur und Anwendungen", "Technologieauswahl und Modernisierungsplanung", "Roadmap und Identifikation von Risiken"],
      technologies: ["Architekturdokumentation", "Cloud- und Integrationsmuster", "Sicherheits- und Betriebsanforderungen"],
      useCases: ["Optionen vor dem Ersatz einer Altanwendung bewerten.", "Eine Roadmap zur Cloud-Modernisierung priorisieren."],
      process: "Wir sprechen mit Beteiligten, analysieren die Ausgangslage, vergleichen Optionen und dokumentieren Empfehlungen und Zielkonflikte.",
      faq: [{ question: "Kann die Beratung vor einer konkreten Projektdefinition beginnen?", answer: "Ja. Eine Analysephase kann helfen, Problem, Rahmenbedingungen und nächste Schritte zu klären." }, { question: "Passen die Empfehlungen zu unserem Team?", answer: "Wir berücksichtigen Kompetenzen, Betriebsverantwortung und Budget bei der Bewertung." }],
    },
  },
  "media-design": {
    en: {
      value: "Make digital products easier to use and help your brand communicate consistently across channels.",
      problems: ["Users struggle to complete important tasks.", "Inconsistent interfaces and content weaken the overall experience."],
      capabilities: ["User journeys, wireframes and interactive prototypes", "Accessible interface and design system foundations", "Brand assets and social media creative"],
      technologies: ["Interactive prototyping tools", "Design tokens and component libraries", "Responsive web and content formats"],
      useCases: ["Simplify onboarding for a business application.", "Create a consistent visual system for a website and social channels."],
      process: "We clarify audience and goals, map key journeys, prototype solutions and refine them with feedback before handover.",
      faq: [{ question: "Can design work with our existing brand?", answer: "Yes. We can work within existing guidelines or identify areas that need a consistent visual direction." }, { question: "Do you consider accessibility?", answer: "Accessibility is considered in interaction, contrast and content structure; formal conformance requires further assessment and testing." }],
    },
    de: {
      value: "Machen Sie digitale Produkte verständlicher und stärken Sie einen konsistenten Markenauftritt über alle Kanäle.",
      problems: ["Nutzende können wichtige Aufgaben nur schwer abschließen.", "Uneinheitliche Oberflächen und Inhalte schwächen das Gesamterlebnis."],
      capabilities: ["User Journeys, Wireframes und interaktive Prototypen", "Barrierebewusste Oberflächen und Designsystem-Grundlagen", "Markenelemente und Social-Media-Gestaltung"],
      technologies: ["Werkzeuge für interaktive Prototypen", "Design Tokens und Komponentenbibliotheken", "Responsive Web- und Content-Formate"],
      useCases: ["Das Onboarding einer Geschäftsanwendung vereinfachen.", "Ein konsistentes visuelles System für Website und Social Media entwickeln."],
      process: "Wir klären Zielgruppe und Ziele, gestalten zentrale Abläufe, testen Prototypen anhand von Feedback und bereiten die Übergabe vor.",
      faq: [{ question: "Können bestehende Markenrichtlinien genutzt werden?", answer: "Ja. Wir können vorhandene Richtlinien anwenden oder Bereiche für eine einheitliche Gestaltung identifizieren." }, { question: "Berücksichtigen Sie Barrierefreiheit?", answer: "Wir berücksichtigen Interaktion, Kontrast und Inhaltsstruktur. Ein formaler Konformitätsnachweis erfordert zusätzliche Prüfungen." }],
    },
  },
};

export const serviceDeliverables: Record<string, Record<Locale, string[]>> = {
  "ai-solutions": {
    en: ["Use-case and data-access assessment", "An agreed prototype or application with evaluation criteria", "Integration and handover documentation"],
    de: ["Bewertung von Anwendungsfall und Datenzugriff", "Ein vereinbarter Prototyp oder eine Anwendung mit Bewertungskriterien", "Dokumentation zu Integration und Übergabe"],
  },
  "ai-automation": {
    en: ["Workflow map and exception-handling plan", "Configured automation and agreed integrations", "Test cases and operating guidance"],
    de: ["Prozessübersicht und Plan zur Ausnahmebehandlung", "Eingerichtete Automatisierung und vereinbarte Schnittstellen", "Testfälle und Hinweise zum Betrieb"],
  },
  "cloud-solutions": {
    en: ["Architecture and migration plan", "Agreed infrastructure configuration and deployment pipelines", "Operational documentation and handover"],
    de: ["Architektur- und Migrationsplan", "Vereinbarte Infrastrukturkonfiguration und Deployment-Pipelines", "Betriebsdokumentation und Übergabe"],
  },
  "software-development": {
    en: ["Prioritized scope and solution architecture", "Tested application and agreed integrations", "Source code and deployment documentation as agreed"],
    de: ["Priorisierter Leistungsumfang und Lösungsarchitektur", "Getestete Anwendung und vereinbarte Schnittstellen", "Quellcode und Deployment-Dokumentation nach Vereinbarung"],
  },
  "media-design": {
    en: ["User flows and design concepts", "Agreed interface designs or creative assets", "Reusable design guidance and handover files"],
    de: ["Nutzerabläufe und Gestaltungskonzepte", "Vereinbarte Oberflächendesigns oder Gestaltungsmaterialien", "Wiederverwendbare Gestaltungsrichtlinien und Übergabedateien"],
  },
  "it-consulting": {
    en: ["Assessment of the current technology landscape", "Options, risks and documented recommendations", "Prioritized roadmap and next steps"],
    de: ["Bewertung der bestehenden Technologielandschaft", "Optionen, Risiken und dokumentierte Empfehlungen", "Priorisierte Roadmap und nächste Schritte"],
  },
};

export const serviceBenefits: Record<string, Record<Locale, string>> = {
  "ai-solutions": { en: "Potential benefits include faster access to relevant information and more consistent support for human decisions. Results depend on data quality and evaluation.", de: "Mögliche Vorteile sind ein schnellerer Zugang zu relevanten Informationen und eine konsistentere Unterstützung menschlicher Entscheidungen. Die Ergebnisse hängen von Datenqualität und Evaluierung ab." },
  "ai-automation": { en: "Well-chosen automation can reduce repetitive handling and make exceptions easier to track; actual time savings depend on the process.", de: "Geeignete Automatisierung kann Routinearbeit reduzieren und Ausnahmen transparenter machen. Die tatsächliche Zeitersparnis hängt vom Prozess ab." },
  "cloud-solutions": { en: "A considered cloud foundation can make changes more repeatable and provide clearer operational visibility.", de: "Eine durchdachte Cloud-Basis kann Änderungen reproduzierbarer machen und mehr Transparenz im Betrieb schaffen." },
  "software-development": { en: "Software tailored to a workflow can reduce duplicate entry and give teams a clearer way to manage information.", de: "Auf Arbeitsabläufe zugeschnittene Software kann doppelte Dateneingabe reduzieren und Informationen übersichtlicher machen." },
  "it-consulting": { en: "A documented roadmap helps stakeholders compare trade-offs and prioritize investments before committing to implementation.", de: "Eine dokumentierte Roadmap hilft Beteiligten, Zielkonflikte abzuwägen und Investitionen vor der Umsetzung zu priorisieren." },
  "media-design": { en: "Clearer journeys and consistent interfaces can help users navigate tasks with less friction; usability should be verified with testing.", de: "Klare Abläufe und konsistente Oberflächen können Nutzenden Aufgaben erleichtern. Die Gebrauchstauglichkeit sollte durch Tests überprüft werden." },
};
