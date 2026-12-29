import { Resend } from "resend";
import { contactSchema } from "@/lib/contact";

export async function POST(request: Request) {
  if (!process.env.RESEND_API_KEY || !process.env.CONTACT_EMAIL || !process.env.RESEND_FROM_EMAIL) {
    return Response.json({ error: "Contact form is not configured yet. Please try again later." }, { status: 503 });
  }

  let body: unknown;
  try {
    body = await request.json();
  } catch {
    return Response.json({ error: "Invalid request." }, { status: 400 });
  }

  const parsed = contactSchema.safeParse(body);
  if (!parsed.success) {
    return Response.json({ error: "Please check your details and try again." }, { status: 400 });
  }

const { name, email, service, budget, message } = parsed.data;
  try {
    const { error } = await new Resend(process.env.RESEND_API_KEY).emails.send({
      from: process.env.RESEND_FROM_EMAIL,
      to: process.env.CONTACT_EMAIL,
      replyTo: email,
      subject: `New project enquiry: ${service}`,
      text: `Name: ${name}\nEmail: ${email}\nService: ${service}\nBudget: ${budget || "Not specified"}\n\n${message}`,
    });
    if (error) {
      console.error("Resend error:", error);
      return Response.json({ error: "Your message could not be sent. Please try again." }, { status: 502 });
    }
    return Response.json({ success: true });
  } catch (error) {
    console.error("Contact delivery failed:", error);
    return Response.json({ error: "Your message could not be sent. Please try again." }, { status: 502 });
  }
}
