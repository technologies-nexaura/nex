import { Ratelimit } from "@upstash/ratelimit";
import { Redis } from "@upstash/redis";
import { Resend } from "resend";
import { submissionSchema } from "@/lib/contact";

export async function POST(request: Request) {
  const { RESEND_API_KEY, CONTACT_EMAIL, RESEND_FROM_EMAIL, TURNSTILE_SECRET_KEY, UPSTASH_REDIS_REST_URL, UPSTASH_REDIS_REST_TOKEN } = process.env;
  if (!RESEND_API_KEY || !CONTACT_EMAIL || !RESEND_FROM_EMAIL || !TURNSTILE_SECRET_KEY || !UPSTASH_REDIS_REST_URL || !UPSTASH_REDIS_REST_TOKEN) {
    console.error("Contact form configuration is incomplete.");
    return Response.json({ error: "Contact form is not configured.", code: "NOT_CONFIGURED" }, { status: 503 });
  }

  if (Number(request.headers.get("content-length")) > 16_384) return Response.json({ error: "Request too large." }, { status: 413 });
  let body: unknown;
  try {
    const text = await request.text();
    if (text.length > 16_384) return Response.json({ error: "Request too large." }, { status: 413 });
    body = JSON.parse(text);
  } catch {
    return Response.json({ error: "Invalid request." }, { status: 400 });
  }
  const parsed = submissionSchema.safeParse(body);
  if (!parsed.success) return Response.json({ error: "Invalid enquiry." }, { status: 400 });

  // Vercel overwrites this header; elsewhere use a shared limit instead of trusting client-supplied IPs.
  const ip = process.env.VERCEL === "1" ? request.headers.get("x-forwarded-for")?.split(",")[0]?.trim() : undefined;
  try {
    const limiter = new Ratelimit({ redis: new Redis({ url: UPSTASH_REDIS_REST_URL, token: UPSTASH_REDIS_REST_TOKEN }), limiter: Ratelimit.slidingWindow(5, "10 m"), prefix: "nexaura:contact" });
    const limit = await limiter.limit(ip || "shared");
    if (!limit.success) return Response.json({ error: "Too many requests." }, { status: 429 });

    const verification = await fetch("https://challenges.cloudflare.com/turnstile/v0/siteverify", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ secret: TURNSTILE_SECRET_KEY, response: parsed.data.token, ...(ip && { remoteip: ip }) }),
      cache: "no-store",
    });
    if (!verification.ok) {
      console.error("Turnstile verification service returned", verification.status);
      return Response.json({ error: "Verification unavailable." }, { status: 503 });
    }
    const result: unknown = await verification.json();
    if (!result || typeof result !== "object" || !("success" in result) || result.success !== true) {
      return Response.json({ error: "Verification failed." }, { status: 400 });
    }
  } catch (error) {
    console.error("Contact protection failed:", error);
    return Response.json({ error: "Contact protection unavailable." }, { status: 503 });
  }

  const { name, email, company, country, service, budget, timeline, message, locale } = parsed.data;
  const resend = new Resend(RESEND_API_KEY);
  try {
    const notification = await resend.emails.send({
      from: RESEND_FROM_EMAIL,
      to: CONTACT_EMAIL,
      replyTo: email,
      subject: `New project enquiry: ${service}`,
      text: `Name: ${name}\nEmail: ${email}\nCompany: ${company || "Not specified"}\nCountry: ${country}\nService: ${service}\nBudget: ${budget}\nTimeline: ${timeline}\nLanguage: ${locale}\n\n${message}`,
    });
    if (notification.error || !notification.data?.id) {
      console.error("Enquiry notification failed:", notification.error);
      return Response.json({ error: "Enquiry delivery could not be confirmed.", code: "DELIVERY_UNCONFIRMED" }, { status: 502 });
    }
  } catch (error) {
    console.error("Enquiry notification failed:", error);
    return Response.json({ error: "Enquiry delivery could not be confirmed.", code: "DELIVERY_UNCONFIRMED" }, { status: 502 });
  }

  let acknowledged = false;
  try {
    const result = await resend.emails.send({
      from: RESEND_FROM_EMAIL,
      to: email,
      subject: locale === "de" ? "Ihre Anfrage an NexAura Technologies" : "Your enquiry to NexAura Technologies",
      text: locale === "de"
        ? `Guten Tag ${name},\n\nvielen Dank für Ihre Anfrage an NexAura Technologies. Wir haben Ihre Nachricht erhalten und melden uns bei Ihnen.\n\nFreundliche Grüße\nNexAura Technologies`
        : `Hello ${name},\n\nThank you for contacting NexAura Technologies. We have received your enquiry and will be in touch.\n\nBest regards,\nNexAura Technologies`,
    });
    if (result.error || !result.data?.id) console.error("Acknowledgement email could not be confirmed:", result.error);
    else acknowledged = true;
  } catch (error) {
    console.error("Acknowledgement email failed:", error);
  }
  return Response.json({ success: true, acknowledged });
}
