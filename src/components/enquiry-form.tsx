"use client";

import { useState } from "react";
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { ArrowUpRight } from "lucide-react";
import { contactSchema, type ContactValues } from "@/lib/contact";
import { copy, services, type Locale } from "@/lib/content";
import { Button } from "@/components/ui/button";

export function EnquiryForm({ locale }: { locale: Locale }) {
  const t = copy[locale];
  const [status, setStatus] = useState<{ ok: boolean; message: string } | null>(null);
  const { register, handleSubmit, reset, formState: { errors, isSubmitting } } = useForm<ContactValues>({ resolver: zodResolver(contactSchema) });
  async function submit(values: ContactValues) {
    setStatus(null);
    try {
      const response = await fetch("/api/contact", { method: "POST", headers: { "Content-Type": "application/json" }, body: JSON.stringify(values) });
      if (!response.ok) {
        setStatus({ ok: false, message: response.status === 503 ? t.unconfigured : t.error });
        return;
      }
      reset();
      setStatus({ ok: true, message: t.success });
    } catch {
      setStatus({ ok: false, message: t.error });
    }
  }
  return <form className="contact-form" onSubmit={handleSubmit(submit)} noValidate>
    <div className="form-row">
      <label>{t.name}<input autoComplete="name" required aria-invalid={!!errors.name} aria-describedby={errors.name ? "name-error" : undefined} {...register("name")} />{errors.name && <span id="name-error">{t.required}</span>}</label>
      <label>{t.email}<input type="email" autoComplete="email" required aria-invalid={!!errors.email} aria-describedby={errors.email ? "email-error" : undefined} {...register("email")} />{errors.email && <span id="email-error">{t.required}</span>}</label>
    </div>
    <div className="form-row">
      <label>{t.service}<select defaultValue="" required aria-invalid={!!errors.service} aria-describedby={errors.service ? "service-error" : undefined} {...register("service")}><option value="" disabled>{t.choose}</option>{services.map((service) => <option key={service.slug} value={service.en.title}>{service[locale].title}</option>)}</select>{errors.service && <span id="service-error">{t.required}</span>}</label>
      <label>{t.budget} <small>({t.optional})</small><select defaultValue="" {...register("budget")}><option value="">{t.optional}</option><option>€5,000 – €10,000</option><option>€10,000 – €25,000</option><option>€25,000 – €50,000</option><option>€50,000+</option></select></label>
    </div>
    <label>{t.message}<textarea rows={5} required placeholder={t.messagePlaceholder} aria-invalid={!!errors.message} aria-describedby={errors.message ? "message-error" : undefined} {...register("message")} />{errors.message && <span id="message-error">{t.required}</span>}</label>
    <Button type="submit" disabled={isSubmitting}>{isSubmitting ? t.sending : t.send}<ArrowUpRight size={17} /></Button>
    {status && <p className={status.ok ? "form-status success" : "form-status error"} role="status">{status.message}</p>}
  </form>;
}
