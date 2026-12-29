import Link from "next/link";
import { ArrowUpRight, Braces, Cloud, Layers3, Lightbulb, Sparkles, Workflow } from "lucide-react";
import { copy, services, servicePath, type Locale } from "@/lib/content";

const icons = { spark: Sparkles, workflow: Workflow, cloud: Cloud, code: Braces, design: Layers3, consult: Lightbulb };

export function ServiceCards({ locale }: { locale: Locale }) {
  return <div className="service-grid">{services.map((service, index) => {
    const Icon = icons[service.icon];
    return <Link className="service-card" href={servicePath(locale, service)} key={service.slug}><div className="card-top"><span className="service-icon"><Icon size={23} strokeWidth={1.5} /></span><span>0{index + 1} / 06</span></div><div><h3>{service[locale].title}</h3><p>{service[locale].summary}</p></div><div className="card-bottom"><span>{copy[locale].learn}</span><ArrowUpRight size={19} /></div></Link>;
  })}</div>;
}
