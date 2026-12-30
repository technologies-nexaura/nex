import Link from "next/link";
import { ArrowDown, ArrowUpRight, BrainCircuit, CloudCog, Code2, Palette, Workflow } from "lucide-react";
import { notFound } from "next/navigation";
import { ContactBanner, Label, SectionHeading } from "@/components/content-blocks";
import { HeroArt, HeroIllustration } from "@/components/hero-art";
import { Reveal } from "@/components/reveal";
import { ServiceCards } from "@/components/service-cards";
import { Button } from "@/components/ui/button";
import { copy, isLocale } from "@/lib/content";
import { getProjects } from "@/lib/sanity-content";
import { ProjectCard } from "@/components/project-card";
import { pageMetadata } from "@/lib/seo";
import "./home.css";

export async function generateMetadata({ params }: { params: Promise<{ locale: string }> }) {
  const { locale } = await params;
  if (!isLocale(locale)) return {};
  return pageMetadata(locale, locale === "de" ? "KI, Cloud und Software" : "AI, Cloud and Software", locale === "de" ? "KI, Cloud und individuelle Software für Unternehmen, die ihre digitale Zukunft gestalten." : "AI, cloud and custom software for businesses building their digital future.", { en: "/en", de: "/de" });
}

export default async function HomePage({ params }: { params: Promise<{ locale: string }> }) {
  const { locale } = await params;
  if (!isLocale(locale)) notFound();
  const t = copy[locale];
  const de = locale === "de";
  const projects = await getProjects();
  const featuredProject = projects.find((project) => project.featured) ?? projects.find((project) => project.type !== "client") ?? projects[0];
  const capabilities = de ? [
    ["KI & intelligente Systeme", "Wissen zugänglich machen und Entscheidungen unterstützen."],
    ["Cloud & Infrastruktur", "Digitale Grundlagen planen und weiterentwickeln."],
    ["Softwareentwicklung", "Anwendungen für konkrete Geschäftsprozesse gestalten."],
    ["Automatisierung & Integration", "Abläufe und bestehende Systeme verbinden."],
    ["Digitale Erlebnisse & UI/UX-Design", "Nutzerfreundliche Oberflächen und Inhalte entwickeln."],
  ] : [
    ["AI & Intelligent Systems", "Make knowledge accessible and support decisions."],
    ["Cloud & Infrastructure", "Plan and evolve digital foundations."],
    ["Software Engineering", "Build applications for real business workflows."],
    ["Automation & Integration", "Connect processes and existing systems."],
    ["Digital Experience & UI/UX Design", "Create usable interfaces and content."],
  ];
  const capabilityIcons = [BrainCircuit, CloudCog, Code2, Workflow, Palette];
  return <div className="home-v2">
    <section className="hero home-hero"><HeroArt /><div className="container hero-grid"><div className="hero-copy"><Label>{de ? "TECHNOLOGIE FÜR IHRE ZUKUNFT" : "TECHNOLOGY FOR WHAT'S NEXT"}</Label><h1>{de ? "Intelligente Lösungen" : "Intelligent solutions"} <span>{de ? "für eine digitale Zukunft." : "for a digital future."}</span></h1><p>{de ? "Wir helfen ambitionierten Unternehmen, komplexe Herausforderungen mit KI, Automatisierung, Cloud und individueller Software in Fortschritt zu verwandeln." : "We help ambitious businesses turn complex challenges into meaningful progress through AI, automation, cloud and custom software."}</p><div className="hero-actions"><Button asChild><Link href={`/${locale}/contact`}>{t.heroCta}<ArrowUpRight size={18} /></Link></Button><Button asChild variant="outline"><Link href={`/${locale}/services`}>{t.explore}<ArrowUpRight size={18} /></Link></Button></div><div className="hero-capabilities" aria-label={de ? "Unsere Schwerpunkte" : "Our capabilities"}><span>{de ? "KI & AUTOMATISIERUNG" : "AI & AUTOMATION"}</span><span>CLOUD</span><span>SOFTWARE</span></div></div><HeroIllustration /></div><div className="container hero-bottom"><span>{de ? "HEUTE INNOVIEREN. MORGEN GESTALTEN." : "INNOVATING TODAY. BUILDING TOMORROW."}</span><span>{de ? "MEHR ENTDECKEN" : "SCROLL TO EXPLORE"} <ArrowDown size={13} /></span></div></section>
    <div className="home-specialisms"><div className="container"><span>{de ? "UNSERE SCHWERPUNKTE" : "OUR FOCUS"}</span><b>{de ? "KI & AUTOMATISIERUNG" : "AI & AUTOMATION"}</b><i /><b>CLOUD</b><i /><b>SOFTWARE</b><i /><b>DESIGN</b></div></div>
    <section className="home-section home-services"><Reveal className="container"><SectionHeading label={t.servicesLabel} title={de ? "Technologie, die Ideen weiterbringt." : "From ambition to impact."} description={de ? "Strategie, Technologie und Gestaltung – abgestimmt auf die Herausforderungen Ihres Unternehmens." : "Strategy, engineering and design brought together around the challenges that matter to your business."} /><ServiceCards locale={locale} /><Link className="inline-link all-services" href={`/${locale}/services`}>{t.allServices} <ArrowUpRight size={17} /></Link></Reveal></section>
    <section className="home-ecosystem"><Reveal className="container ecosystem-layout"><div><Label>{de ? "UNSER TECHNOLOGIE-ÖKOSYSTEM" : "OUR TECHNOLOGY ECOSYSTEM"}</Label><h2>{de ? "Die richtigen Bausteine. Intelligent verbunden." : "Connected thinking. Powerful possibilities."}</h2><p>{de ? "Wir wählen Technologien passend zu Ihren Zielen und verbinden Anwendungen, Daten und Infrastruktur zu durchdachten digitalen Lösungen." : "We choose the right tools for your goals, connecting applications, data and infrastructure into cohesive digital solutions."}</p><Link className="inline-link" href={`/${locale}/services`}>{t.explore} <ArrowUpRight size={17} /></Link></div><div className="ecosystem-map"><div className="ecosystem-hub"><span>✳</span><small>NEXAURA</small></div><div className="ecosystem-items">{capabilities.map(([name, description], index) => { const Icon = capabilityIcons[index]; return <div className="ecosystem-item" key={name}><Icon size={18} strokeWidth={1.5} /><div className="ecosystem-item-copy"><span>{name}</span><p>{description}</p></div><small>0{index + 1}</small></div>; })}</div></div></Reveal></section>
    <section className="home-why"><Reveal className="container home-why-grid"><div><Label>{t.whyLabel}</Label><h2>{de ? "Technologie ist nur der Anfang." : "Technology is just the beginning."}</h2><p>{de ? "Gute Lösungen entstehen aus Verständnis. Wir verbinden unternehmerisches Denken mit praktischer Innovation und partnerschaftlicher Zusammenarbeit." : "Better solutions start with understanding. We combine business thinking, practical innovation and collaborative delivery."}</p><Link className="inline-link" href={`/${locale}/about`}>{de ? "Unser Ansatz" : "Our approach"} <ArrowUpRight size={17} /></Link></div><div className="why-statements">{(de ? [["01", "Geschäftsziele zuerst", "Technologie im Dienst Ihrer Ziele."], ["02", "Gemeinsam entwickeln", "Transparente Entscheidungen und frühes Feedback."], ["03", "Für morgen gebaut", "Durchdachte Lösungen für langfristige Zusammenarbeit."]] : [["01", "Business first", "Technology in service of your goals."], ["02", "Built together", "Clear decisions and feedback along the way."], ["03", "Made for tomorrow", "Thoughtful engineering for a lasting partnership."]]).map(([number, title, text]) => <article key={number}><span>{number}</span><div><h3>{title}</h3><p>{text}</p></div><ArrowUpRight size={18} /></article>)}</div></Reveal></section>
    <section className="home-section home-process"><Reveal className="container"><SectionHeading label={t.processLabel} title={de ? "Von der Vision zur Umsetzung." : "A clear path from idea to impact."} description={de ? "Ein partnerschaftlicher Prozess – von der ersten Frage bis zur Weiterentwicklung." : "A collaborative process, from the first question to what comes next."} /><div className="process-path">{t.steps.map(([number, title, text]) => <article key={number}><div className="process-number">{number}</div><div><h3>{title}</h3><p>{text}</p></div></article>)}</div></Reveal></section>
    {featuredProject && <section className="home-section home-showcase"><Reveal className="container"><SectionHeading label={de ? "AUSGEWÄHLTE ARBEIT" : "SELECTED WORK"} title={de ? "Ideen werden greifbar." : "Possibility, made tangible."} description={de ? "Entdecken Sie Projekte und klar gekennzeichnete Konzepte." : "Explore projects and clearly labelled concepts."} /><div className="featured-project"><div className="project-grid"><ProjectCard project={featuredProject} locale={locale} showcase /></div></div><Link className="inline-link all-services" href={`/${locale}/projects`}>{de ? "Alle Projekte und Konzepte" : "Explore projects and concepts"} <ArrowUpRight size={17} /></Link></Reveal></section>}
    <ContactBanner locale={locale} />
  </div>;
}
