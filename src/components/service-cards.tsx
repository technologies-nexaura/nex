import Link from "next/link";
import { ArrowUpRight, Braces, Cloud, Layers3, Lightbulb, Sparkles, Workflow } from "lucide-react";
import { copy, services, servicePath, type Locale } from "@/lib/content";

const icons = { spark: Sparkles, workflow: Workflow, cloud: Cloud, code: Braces, design: Layers3, consult: Lightbulb };

export function ServiceCards({ locale }: { locale: Locale }) {
  return <div className="service-grid">{services.map((service, index) => {
    const Icon = icons[service.icon];
    return <Link className={`service-card service-card-${service.icon}`} href={servicePath(locale, service)} key={service.slug}><div className="card-top"><span className="service-icon"><Icon size={25} strokeWidth={1.4} /></span><span>0{index + 1} / 06</span></div><div className="service-card-body"><h3>{service[locale].title}</h3><p>{service[locale].summary}</p></div><div className="card-bottom"><span>{copy[locale].learn}</span><span className="card-arrow"><ArrowUpRight size={19} /></span></div></Link>;
  })}</div>;
}
