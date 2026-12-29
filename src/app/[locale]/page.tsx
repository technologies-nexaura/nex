import Link from "next/link";
import { ArrowDown, ArrowUpRight, Boxes, BrainCircuit, CloudCog, Code2, Layers, Palette } from "lucide-react";
import { notFound } from "next/navigation";
import { ContactBanner, Label, SectionHeading } from "@/components/content-blocks";
import { HeroArt } from "@/components/hero-art";
import { Reveal } from "@/components/reveal";
import { ServiceCards } from "@/components/service-cards";
import { Button } from "@/components/ui/button";
import { copy, isLocale } from "@/lib/content";
import { getProjects } from "@/lib/sanity-content";
import { ProjectCard } from "@/components/project-card";
import { pageMetadata } from "@/lib/seo";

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
  const capabilities = de ? ["Künstliche Intelligenz", "KI-Agenten & Automatisierung", "Cloud-Architektur", "Softwareentwicklung", "Digitale Produkte", "UI/UX & Kreativdesign"] : ["Artificial intelligence", "AI agents & automation", "Cloud architecture", "Software engineering", "Digital products", "UI/UX & creative design"];
  const capabilityIcons = [BrainCircuit, Boxes, CloudCog, Code2, Layers, Palette];
  return <>
    <section className="hero home-hero"><div className="container hero-grid"><div className="hero-copy"><Label>{de ? "NEXAURA TECHNOLOGIES / HEUTE INNOVIEREN" : "NEXAURA TECHNOLOGIES / INNOVATING TODAY"}</Label><h1>{de ? "Technologie, die" : "Building what"} <span>{de ? "Zukunft möglich macht." : "comes next."}</span></h1><p>{de ? "Wir verbinden KI, Cloud, Design und Softwareentwicklung, um aus komplexen Herausforderungen durchdachte digitale Lösungen zu machen." : "We bring AI, cloud, design and software engineering together to turn complex challenges into purposeful digital solutions."}</p><div className="hero-actions"><Button asChild><Link href={`/${locale}/contact`}>{t.heroCta}<ArrowUpRight size={18} /></Link></Button><Button asChild variant="outline"><Link href={`/${locale}/services`}>{t.explore}<ArrowUpRight size={18} /></Link></Button></div></div><HeroArt /></div><div className="container hero-bottom"><span>AI & AUTOMATION <b aria-hidden="true">✳</b> CLOUD <b aria-hidden="true">✳</b> SOFTWARE <b aria-hidden="true">✳</b> DESIGN</span><span>{de ? "MEHR ENTDECKEN" : "SCROLL TO EXPLORE"} <ArrowDown size={13} /></span></div></section>
    <section className="expertise-section"><div className="container expertise-layout"><Reveal><Label>{de ? "UNSERE EXPERTISE" : "OUR EXPERTISE"}</Label><h2>{de ? "Komplexität verstehen. Möglichkeiten schaffen." : "Make complexity feel like possibility."}</h2><p>{de ? "Von der ersten Idee bis zur Weiterentwicklung verbinden wir Strategie, Kreativität und Technologie zu einem klaren Weg nach vorn." : "From first idea to ongoing evolution, we connect strategy, creativity and technology to make progress tangible."}</p><Link className="expertise-link" href={`/${locale}/about`}>{de ? "Lernen Sie uns kennen" : "Get to know NexAura"} <ArrowUpRight size={17} /></Link></Reveal><div className="expertise-grid">{capabilities.map((name, index) => { const Icon = capabilityIcons[index]; return <div className="expertise-item" key={name}><Icon size={23} strokeWidth={1.4} /><span>{name}</span><small>0{index + 1}</small></div>; })}</div></div></section>
    <section className="section-pad container home-services"><Reveal><SectionHeading label={t.servicesLabel} title={de ? "Von der Idee zur Wirkung." : "Ideas, engineered for impact."} description={de ? "Sechs Kompetenzen. Ein gemeinsames Ziel: Technologie, die zu Ihrem Unternehmen passt." : "Six capabilities. One shared purpose: technology built around your business."} /><ServiceCards locale={locale} /><Link className="inline-link all-services" href={`/${locale}/services`}>{t.allServices} <ArrowUpRight size={17} /></Link></Reveal></section>
    <section className="home-why"><Reveal className="container home-why-grid"><div><Label>{t.whyLabel}</Label><h2>{de ? "Ein Partner für das, was vor Ihnen liegt." : "A partner for what comes next."}</h2><p>{de ? "Gute Technologie beginnt mit den richtigen Fragen. Wir verbinden unternehmerisches Denken mit praktischer Innovation und partnerschaftlicher Zusammenarbeit." : "Great technology starts with the right questions. We bring business thinking, practical innovation and collaborative delivery into the same conversation."}</p><Link className="inline-link" href={`/${locale}/about`}>{de ? "Unser Ansatz" : "Our approach"} <ArrowUpRight size={17} /></Link></div><div className="why-statements">{(de ? [["01", "Geschäftsziele zuerst", "Technologie im Dienst Ihrer Ziele."], ["02", "Gemeinsam entwickeln", "Transparente Entscheidungen und frühes Feedback."], ["03", "Weiter denken", "Lösungen, die mit Ihren Anforderungen wachsen können."]] : [["01", "Business first", "Technology in service of your goals."], ["02", "Built together", "Clear decisions and feedback along the way."], ["03", "Designed to evolve", "Solutions made to grow with your needs."]]).map(([number, title, text]) => <article key={number}><span>{number}</span><div><h3>{title}</h3><p>{text}</p></div><ArrowUpRight size={18} /></article>)}</div></Reveal></section>
    <section className="section-pad container home-process"><Reveal><SectionHeading label={t.processLabel} title={de ? "Ein klarer Weg. Gemeinsam." : "From vision to momentum."} description={de ? "Ein partnerschaftlicher Prozess, der Raum für neue Erkenntnisse lässt." : "A collaborative process designed to make the journey as considered as the outcome."} /><div className="process-path">{t.steps.map(([number, title, text]) => <article key={number}><div className="process-number">{number}<span>↗</span></div><div><h3>{title}</h3><p>{text}</p></div></article>)}</div></Reveal></section>
    {featuredProject && <section className="section-pad container featured-project"><Reveal><SectionHeading label={de ? "AUSGEWÄHLTE ARBEIT" : "SELECTED WORK"} title={de ? "Ideen werden greifbar." : "A closer look at possibility."} description={de ? "Entdecken Sie Projekte und klar gekennzeichnete Konzepte." : "Explore projects and clearly labelled concepts."} /><div className="project-grid"><ProjectCard project={featuredProject} locale={locale} /></div><Link className="inline-link all-services" href={`/${locale}/projects`}>{de ? "Alle Projekte und Konzepte" : "Explore projects and concepts"} <ArrowUpRight size={17} /></Link></Reveal></section>}
    <ContactBanner locale={locale} />
  </>;
}
