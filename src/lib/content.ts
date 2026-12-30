export const locales = ["en", "de"] as const;
export type Locale = (typeof locales)[number];
export function isLocale(value: string): value is Locale {
  return locales.some((locale) => locale === value);
}

export const copy = {
  en: {
    nav: ["Home", "Services", "Projects", "About", "Contact"],
    cta: "Let's talk", menu: "Toggle navigation",
    eyebrow: "INTELLIGENT TECHNOLOGY. HUMAN IMPACT.",
    hero: "Build the future with", heroAccent: "intelligent technology.",
    heroText: "We help ambitious businesses turn complex challenges into meaningful progress with AI, cloud and custom software.",
    heroCta: "Discuss your project", explore: "Explore our services",
    ticker: "INNOVATING TODAY. BUILDING TOMORROW.",
    servicesLabel: "WHAT WE DO", servicesTitle: "Ideas meet execution.", servicesText: "From first idea to lasting impact, we bring strategy, design and engineering together.",
    learn: "Explore service", allServices: "Explore all services",
    whyLabel: "WHY NEXAURA", whyTitle: "Technology with purpose.", whyText: "The best solutions start with understanding your business. We combine practical thinking, thoughtful design and technology built for the long term.",
    principles: ["Built around your goals", "Collaborative by design", "Ready for what comes next"],
    processLabel: "HOW WE WORK", processTitle: "A clearer path forward.",
    steps: [["01", "Discover", "We listen, ask questions and define the challenge together."], ["02", "Design", "We shape a focused strategy and an experience around your needs."], ["03", "Build", "We develop, test and refine with clarity at every step."], ["04", "Grow", "We support your solution as your business evolves."]],
    contactLabel: "LET'S CREATE WHAT'S NEXT", contactTitle: "A better future starts with a conversation.", contactText: "Have an idea or a challenge? Tell us what you're working on.",
    aboutLabel: "ABOUT NEXAURA", aboutTitle: "People, purpose and possibility.", aboutText: "NexAura Technologies brings together technology, creativity and a commitment to solving meaningful business challenges.",
    aboutBody: "Our approach is simple: listen closely, think beyond the obvious, and build solutions that make technology work better for people. From intelligent automation to modern digital experiences, we partner with businesses ready to move forward.",
    vision: "Our vision", visionText: "A future where thoughtful technology helps businesses and people do more.",
    team: "Our team", teamText: "A collaborative approach that brings together the right perspectives for each challenge.",
    formTitle: "Let's build something great.", formText: "Tell us about your project and we'll be in touch.",
    name: "Full name", email: "Business email", service: "Service required", choose: "Select a service", budget: "Estimated project budget", optional: "Optional", message: "Project description", messagePlaceholder: "Tell us about your goals, timeline or challenge...", send: "Send enquiry", sending: "Sending...",
    required: "Please check this field.", success: "Thank you. Your enquiry was accepted for delivery.", error: "We couldn't send your enquiry. Please try again later.", unconfigured: "The enquiry form is not configured yet. Please try again later.",
    footer: "Innovating Today. Building Tomorrow.", footerText: "Intelligent technology for a changing world.", rights: "All rights reserved.", back: "Back to top",
    servicePageLabel: "OUR SERVICES", servicePageTitle: "Built for your next chapter.", servicePageText: "Practical technology and creative expertise, brought together for your business.",
    offer: "What we offer", challenge: "Problems we solve", approach: "Our approach", technology: "Technology", faq: "Frequently asked questions", faqQ: "Where do we start?", faqA: "We start with a conversation about your goals, challenges and the right next step for your business.",
    projectNote: "Relevant projects and case studies will be added as they become available.", related: "Relevant projects", consultation: "Request a consultation",
  },
  de: {
    nav: ["Startseite", "Leistungen", "Projekte", "Über uns", "Kontakt"],
    cta: "Kontakt", menu: "Navigation öffnen oder schließen",
    eyebrow: "INTELLIGENTE TECHNOLOGIE. MENSCHLICHE WIRKUNG.",
    hero: "Gestalten Sie die Zukunft mit", heroAccent: "intelligenter Technologie.",
    heroText: "Wir helfen ambitionierten Unternehmen, komplexe Herausforderungen mit KI, Cloud und individueller Software in Fortschritt zu verwandeln.",
    heroCta: "Projekt besprechen", explore: "Unsere Leistungen",
    ticker: "HEUTE INNOVIEREN. MORGEN GESTALTEN.",
    servicesLabel: "WAS WIR TUN", servicesTitle: "Ideen werden Realität.", servicesText: "Von der ersten Idee bis zur nachhaltigen Wirkung verbinden wir Strategie, Design und Entwicklung.",
    learn: "Leistung entdecken", allServices: "Alle Leistungen entdecken",
    whyLabel: "WARUM NEXAURA", whyTitle: "Technologie mit Ziel.", whyText: "Die besten Lösungen beginnen damit, Ihr Unternehmen zu verstehen. Wir verbinden praxisnahes Denken, durchdachtes Design und langfristig ausgelegte Technologie.",
    principles: ["Auf Ihre Ziele ausgerichtet", "Partnerschaftlich entwickelt", "Bereit für die Zukunft"],
    processLabel: "UNSERE ARBEITSWEISE", processTitle: "Ein klarer Weg nach vorn.",
    steps: [["01", "Verstehen", "Wir hören zu, stellen Fragen und definieren gemeinsam die Herausforderung."], ["02", "Konzipieren", "Wir entwickeln eine klare Strategie und passende Nutzererlebnisse."], ["03", "Umsetzen", "Wir entwickeln, testen und optimieren transparent in jedem Schritt."], ["04", "Weiterentwickeln", "Wir begleiten Ihre Lösung, während Ihr Unternehmen wächst."]],
    contactLabel: "LASSEN SIE UNS ZUKUNFT GESTALTEN", contactTitle: "Eine bessere Zukunft beginnt mit einem Gespräch.", contactText: "Sie haben eine Idee oder Herausforderung? Erzählen Sie uns davon.",
    aboutLabel: "ÜBER NEXAURA", aboutTitle: "Menschen, Ziele und Möglichkeiten.", aboutText: "NexAura Technologies verbindet Technologie, Kreativität und den Anspruch, wichtige unternehmerische Herausforderungen zu lösen.",
    aboutBody: "Unser Ansatz ist einfach: genau zuhören, weiterdenken und Lösungen entwickeln, die Technologie für Menschen nutzbar machen. Von intelligenter Automatisierung bis zu modernen digitalen Erlebnissen begleiten wir Unternehmen auf ihrem Weg nach vorn.",
    vision: "Unsere Vision", visionText: "Eine Zukunft, in der durchdachte Technologie Unternehmen und Menschen neue Möglichkeiten eröffnet.",
    team: "Unser Team", teamText: "Ein partnerschaftlicher Ansatz, der für jede Herausforderung die richtigen Perspektiven zusammenbringt.",
    formTitle: "Lassen Sie uns etwas Großes schaffen.", formText: "Erzählen Sie uns von Ihrem Projekt. Wir melden uns bei Ihnen.",
    name: "Vollständiger Name", email: "Geschäftliche E-Mail-Adresse", service: "Gewünschte Leistung", choose: "Leistung auswählen", budget: "Geschätztes Projektbudget", optional: "Optional", message: "Projektbeschreibung", messagePlaceholder: "Erzählen Sie uns von Ihren Zielen, Ihrem Zeitplan oder Ihrer Herausforderung...", send: "Anfrage senden", sending: "Wird gesendet...",
    required: "Bitte überprüfen Sie dieses Feld.", success: "Vielen Dank. Ihre Anfrage wurde zur Zustellung angenommen.", error: "Ihre Anfrage konnte nicht gesendet werden. Bitte versuchen Sie es später erneut.", unconfigured: "Das Anfrageformular ist noch nicht eingerichtet. Bitte versuchen Sie es später erneut.",
    footer: "Heute innovieren. Morgen gestalten.", footerText: "Intelligente Technologie für eine Welt im Wandel.", rights: "Alle Rechte vorbehalten.", back: "Nach oben",
    servicePageLabel: "UNSERE LEISTUNGEN", servicePageTitle: "Bereit für Ihren nächsten Schritt.", servicePageText: "Praxisnahe Technologie und kreative Expertise für Ihr Unternehmen.",
    offer: "Unser Angebot", challenge: "Herausforderungen", approach: "Unser Ansatz", technology: "Technologien", faq: "Häufig gestellte Fragen", faqQ: "Wie beginnen wir?", faqA: "Wir beginnen mit einem Gespräch über Ihre Ziele, Herausforderungen und den passenden nächsten Schritt für Ihr Unternehmen.",
    projectNote: "Passende Projekte und Fallstudien werden ergänzt, sobald sie verfügbar sind.", related: "Passende Projekte", consultation: "Beratung anfragen",
  },
} satisfies Record<Locale, Record<string, string | string[] | string[][]>>;

export type Service = {
  slug: string; deSlug: string; icon: "spark" | "workflow" | "cloud" | "code" | "design" | "consult";
  en: { title: string; summary: string; offer: string; challenge: string; approach: string; technology: string };
  de: { title: string; summary: string; offer: string; challenge: string; approach: string; technology: string };
};

export const services: Service[] = [
  { slug: "ai-solutions", deSlug: "ki-loesungen", icon: "spark", en: { title: "AI Solutions", summary: "Turn data and ideas into useful intelligent experiences.", offer: "AI strategy, intelligent applications and integration tailored to your needs.", challenge: "Disconnected information and manual decisions can slow down your teams.", approach: "We identify high-value use cases, validate feasibility and build responsibly.", technology: "Machine learning, large language models and data integration." }, de: { title: "KI-Lösungen", summary: "Verwandeln Sie Daten und Ideen in nützliche intelligente Anwendungen.", offer: "KI-Strategie, intelligente Anwendungen und Integration passend zu Ihren Anforderungen.", challenge: "Verteilte Informationen und manuelle Entscheidungen können Teams ausbremsen.", approach: "Wir identifizieren sinnvolle Anwendungsfälle, prüfen deren Machbarkeit und entwickeln verantwortungsvoll.", technology: "Machine Learning, große Sprachmodelle und Datenintegration." } },
  { slug: "ai-automation", deSlug: "ki-automatisierung", icon: "workflow", en: { title: "AI Automation", summary: "Give your team more time for work that matters.", offer: "Intelligent workflows and automation designed around your operations.", challenge: "Repetitive processes consume time and introduce avoidable friction.", approach: "We map workflows, prioritize opportunities and integrate automation thoughtfully.", technology: "Workflow orchestration, APIs and AI-assisted processes." }, de: { title: "KI-Automatisierung", summary: "Schaffen Sie mehr Zeit für die Aufgaben, die wirklich zählen.", offer: "Intelligente Workflows und Automatisierung für Ihre Abläufe.", challenge: "Wiederkehrende Prozesse kosten Zeit und erzeugen vermeidbare Reibung.", approach: "Wir analysieren Abläufe, priorisieren Potenziale und integrieren Automatisierung gezielt.", technology: "Workflow-Orchestrierung, APIs und KI-gestützte Prozesse." } },
  { slug: "cloud-solutions", deSlug: "cloud-loesungen", icon: "cloud", en: { title: "Cloud Solutions", summary: "Build a secure, scalable foundation for what's next.", offer: "Cloud architecture, migration and modern infrastructure practices.", challenge: "Complex infrastructure can make change difficult and costly.", approach: "We assess your environment and design a cloud roadmap for your goals.", technology: "Cloud platforms, containers, infrastructure as code and DevOps." }, de: { title: "Cloud-Lösungen", summary: "Schaffen Sie eine sichere, skalierbare Grundlage für die Zukunft.", offer: "Cloud-Architektur, Migration und moderne Infrastrukturpraktiken.", challenge: "Komplexe Infrastruktur kann Veränderungen erschweren und verteuern.", approach: "Wir analysieren Ihre Umgebung und entwickeln eine passende Cloud-Roadmap.", technology: "Cloud-Plattformen, Container, Infrastructure as Code und DevOps." } },
  { slug: "software-development", deSlug: "softwareentwicklung", icon: "code", en: { title: "Software Development", summary: "Digital products built around real business needs.", offer: "Custom web applications, platforms and software integrations.", challenge: "Off-the-shelf tools don't always fit the way your business works.", approach: "We turn requirements into tested, maintainable software in collaborative stages.", technology: "Modern web technologies, APIs and cloud-native architecture." }, de: { title: "Softwareentwicklung", summary: "Digitale Produkte für echte Geschäftsanforderungen.", offer: "Individuelle Webanwendungen, Plattformen und Software-Integrationen.", challenge: "Standardlösungen passen nicht immer zu Ihren Geschäftsabläufen.", approach: "Wir setzen Anforderungen schrittweise in getestete, wartbare Software um.", technology: "Moderne Webtechnologien, APIs und Cloud-native Architektur." } },
  { slug: "media-design", deSlug: "medien-design", icon: "design", en: { title: "UI/UX & Media Design", summary: "Distinctive digital experiences designed for people.", offer: "User experience, interface design, brand and social media creative.", challenge: "Inconsistent experiences make it harder to connect with your audience.", approach: "We combine research, clear design and iteration around user needs.", technology: "Prototyping, design systems and digital content production." }, de: { title: "UI/UX & Mediendesign", summary: "Unverwechselbare digitale Erlebnisse für Menschen.", offer: "User Experience, Interface Design, Marken- und Social-Media-Gestaltung.", challenge: "Uneinheitliche Erlebnisse erschweren die Verbindung zu Ihrer Zielgruppe.", approach: "Wir verbinden Recherche, klares Design und iterative Verbesserung.", technology: "Prototyping, Designsysteme und digitale Content-Produktion." } },
  { slug: "it-consulting", deSlug: "it-beratung", icon: "consult", en: { title: "IT Consulting", summary: "Make confident decisions in a changing technology landscape.", offer: "Technology assessment, architecture advice and digital strategy.", challenge: "Unclear priorities and fragmented systems can hold progress back.", approach: "We listen first, assess the options and develop a practical roadmap.", technology: "Architecture planning, cloud strategy and technology assessment." }, de: { title: "IT-Beratung", summary: "Treffen Sie sichere Entscheidungen in einer sich wandelnden Technologiewelt.", offer: "Technologiebewertung, Architekturberatung und digitale Strategie.", challenge: "Unklare Prioritäten und fragmentierte Systeme können Fortschritt bremsen.", approach: "Wir hören zu, bewerten Möglichkeiten und entwickeln eine praxisnahe Roadmap.", technology: "Architekturplanung, Cloud-Strategie und Technologiebewertung." } },
];

export function servicePath(locale: Locale, service: Service) {
  return `/${locale}/services/${locale === "de" ? service.deSlug : service.slug}`;
}
