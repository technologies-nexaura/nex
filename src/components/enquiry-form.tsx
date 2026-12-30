"use client";

import { useRef, useState } from "react";
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { Turnstile, type TurnstileInstance } from "@marsidev/react-turnstile";
import { ArrowUpRight } from "lucide-react";
import Link from "next/link";
import { budgetOptions, contactSchema, enquiryConsent, timelineOptions, type ContactValues } from "@/lib/contact";
import { copy, services, type Locale } from "@/lib/content";
import { Button } from "@/components/ui/button";

export function EnquiryForm({ locale }: { locale: Locale }) {
  const t = copy[locale];
  const de = locale === "de";
  const [status, setStatus] = useState<{ ok: boolean; message: string } | null>(null);
  const [token, setToken] = useState("");
  const widget = useRef<TurnstileInstance>(null);
  const siteKey = process.env.NEXT_PUBLIC_TURNSTILE_SITE_KEY;
  const { register, handleSubmit, reset, formState: { errors, isSubmitting } } = useForm<ContactValues>({ resolver: zodResolver(contactSchema) });
  const budgets = de ? ["Unter 2.500 €", "2.500 – 5.000 €", "5.000 – 10.000 €", "10.000 – 25.000 €", "25.000 – 50.000 €", "50.000 € und mehr"] : ["Under €2,500", "€2,500 – €5,000", "€5,000 – €10,000", "€10,000 – €25,000", "€25,000 – €50,000", "€50,000+"];
  const timelines = de ? ["Sofort", "Innerhalb eines Monats", "Innerhalb von drei Monaten", "Flexibel"] : ["Immediately", "Within 1 month", "Within 3 months", "Flexible"];
  const required = de ? "Bitte geben Sie einen gültigen Wert ein." : "Please enter a valid value.";

  async function submit(values: ContactValues) {
    setStatus(null);
    if (!token) {
      setStatus({ ok: false, message: de ? "Bitte schließen Sie die Sicherheitsprüfung ab." : "Please complete the security check." });
      return;
    }
    try {
      const response = await fetch("/api/contact", { method: "POST", headers: { "Content-Type": "application/json" }, body: JSON.stringify({ ...values, locale, consentVersion: enquiryConsent.version, token }) });
      if (!response.ok) {
        const error: { code?: string } = await response.json();
        setStatus({ ok: false, message: error.code === "NOT_CONFIGURED" ? t.unconfigured : error.code === "DELIVERY_UNCONFIRMED" ? (de ? "Der Sendestatus konnte nicht bestätigt werden. Bitte prüfen Sie vor einem erneuten Versuch, ob Ihre Anfrage bereits eingegangen ist." : "We couldn't confirm whether your enquiry was sent. Please check before submitting it again.") : response.status === 429 ? (de ? "Zu viele Anfragen. Bitte versuchen Sie es später erneut." : "Too many requests. Please try again later.") : response.status === 503 ? (de ? "Die Sicherheitsprüfung ist vorübergehend nicht verfügbar. Bitte versuchen Sie es später erneut." : "The security service is temporarily unavailable. Please try again later.") : t.error });
        return;
      }
      const result: { success?: boolean; acknowledged?: boolean } = await response.json();
      if (result.success !== true || typeof result.acknowledged !== "boolean") {
        throw new Error("Unconfirmed contact response");
      }
      reset();
      setStatus({ ok: true, message: result.acknowledged ? t.success : (de ? "Ihre Anfrage wurde zur Zustellung angenommen. Eine Bestätigungs-E-Mail konnte nicht bestätigt werden." : "Your enquiry was accepted for delivery, but we couldn't confirm the acknowledgement email.") });
    } catch {
      setStatus({ ok: false, message: de ? "Der Sendestatus konnte nicht bestätigt werden. Bitte prüfen Sie Ihre Verbindung, bevor Sie es erneut versuchen." : "We couldn't confirm whether your enquiry was sent. Please check your connection before trying again." });
    } finally {
      setToken("");
      widget.current?.reset();
    }
  }

  return <form className="contact-form" onSubmit={handleSubmit(submit)} noValidate>
    <div className="form-row">
      <label>{t.name}<input autoComplete="name" required aria-invalid={!!errors.name} aria-describedby={errors.name ? "name-error" : undefined} {...register("name")} />{errors.name && <span id="name-error">{required}</span>}</label>
      <label>{t.email}<input type="email" autoComplete="email" required aria-invalid={!!errors.email} aria-describedby={errors.email ? "email-error" : undefined} {...register("email")} />{errors.email && <span id="email-error">{de ? "Bitte geben Sie eine gültige E-Mail-Adresse ein." : "Please enter a valid email address."}</span>}</label>
    </div>
    <div className="form-row">
      <label>{de ? "Unternehmen" : "Company"} <small>({t.optional})</small><input autoComplete="organization" aria-invalid={!!errors.company} aria-describedby={errors.company ? "company-error" : undefined} {...register("company")} />{errors.company && <span id="company-error">{required}</span>}</label>
      <label>{de ? "Land" : "Country"}<input autoComplete="country-name" required aria-invalid={!!errors.country} aria-describedby={errors.country ? "country-error" : undefined} {...register("country")} />{errors.country && <span id="country-error">{required}</span>}</label>
    </div>
    <div className="form-row">
      <label>{t.service}<select defaultValue="" required aria-invalid={!!errors.service} aria-describedby={errors.service ? "service-error" : undefined} {...register("service")}><option value="" disabled>{t.choose}</option>{services.map((service) => <option key={service.slug} value={service.slug}>{service[locale].title}</option>)}</select>{errors.service && <span id="service-error">{required}</span>}</label>
      <label>{t.budget}<select defaultValue="" required aria-invalid={!!errors.budget} aria-describedby={errors.budget ? "budget-error" : undefined} {...register("budget")}><option value="" disabled>{de ? "Budget auswählen" : "Select a budget"}</option>{budgetOptions.map((option, index) => <option key={option} value={option}>{budgets[index]}</option>)}</select>{errors.budget && <span id="budget-error">{required}</span>}</label>
    </div>
    <label>{de ? "Projektzeitplan" : "Project timeline"}<select defaultValue="" required aria-invalid={!!errors.timeline} aria-describedby={errors.timeline ? "timeline-error" : undefined} {...register("timeline")}><option value="" disabled>{de ? "Zeitrahmen auswählen" : "Select a timeline"}</option>{timelineOptions.map((option, index) => <option key={option} value={option}>{timelines[index]}</option>)}</select>{errors.timeline && <span id="timeline-error">{required}</span>}</label>
    <label>{t.message}<textarea rows={5} required placeholder={t.messagePlaceholder} aria-invalid={!!errors.message} aria-describedby={errors.message ? "message-error" : undefined} {...register("message")} />{errors.message && <span id="message-error">{de ? "Bitte beschreiben Sie Ihr Projekt mit mindestens 10 Zeichen." : "Please describe your project in at least 10 characters."}</span>}</label>
    <label className="consent-label"><input type="checkbox" required aria-invalid={!!errors.consent} aria-describedby={errors.consent ? "consent-error" : undefined} {...register("consent")} /><span>{enquiryConsent[locale]}</span></label>
    {errors.consent && <p className="field-error" id="consent-error">{de ? "Bitte bestätigen Sie Ihre Einwilligung." : "Please confirm your consent."}</p>}
    <p><Link className="inline-link" href={`/${locale}/legal/privacy`}>{de ? "Datenschutzhinweise (Entwurf)" : "Privacy notice (draft)"}</Link></p>
    {siteKey ? <Turnstile ref={widget} siteKey={siteKey} onSuccess={setToken} onExpire={() => setToken("")} onError={() => { setToken(""); setStatus({ ok: false, message: de ? "Die Sicherheitsprüfung konnte nicht geladen werden." : "The security check could not be loaded." }); }} options={{ theme: "dark", language: locale, size: "flexible" }} /> : <p className="field-error">{t.unconfigured}</p>}
    <Button type="submit" disabled={isSubmitting || !siteKey}>{isSubmitting ? t.sending : t.send}<ArrowUpRight size={17} /></Button>
    {status && <p className={status.ok ? "form-status success" : "form-status error"} role="status">{status.message}</p>}
  </form>;
}
