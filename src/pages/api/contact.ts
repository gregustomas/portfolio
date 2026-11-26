import type { APIRoute } from "astro";
import { Resend } from "resend";

export const prerender = false;

const EMAIL_RE = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

const escapeHtml = (s: string) =>
  s.replace(/[&<>"']/g, (c) =>
    ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" })[c]!,
  );

const json = (body: unknown, status = 200) =>
  new Response(JSON.stringify(body), {
    status,
    headers: { "Content-Type": "application/json" },
  });

type ContactEnv = {
  RESEND_API_KEY?: string;
  CONTACT_TO_EMAIL?: string;
  CONTACT_FROM_EMAIL?: string;
};

export const POST: APIRoute = async ({ request, locals }) => {
  // Cloudflare Worker secrets (and .dev.vars locally) live on locals.runtime.env.
  const env = ((locals as { runtime?: { env?: ContactEnv } }).runtime?.env ?? {}) as ContactEnv;
  const apiKey = env.RESEND_API_KEY;
  const to = env.CONTACT_TO_EMAIL;
  const from = env.CONTACT_FROM_EMAIL || "Portfolio <onboarding@resend.dev>";

  if (!apiKey || !to) {
    console.error("Contact form: RESEND_API_KEY or CONTACT_TO_EMAIL is not set");
    return json({ error: "Server is not configured." }, 500);
  }

  let data: FormData;
  try {
    data = await request.formData();
  } catch {
    return json({ error: "Invalid request." }, 400);
  }

  // Honeypot: real users never fill this hidden field.
  if (data.get("company")) return json({ ok: true });

  const name = String(data.get("name") ?? "").trim();
  const email = String(data.get("email") ?? "").trim();
  const message = String(data.get("message") ?? "").trim();

  if (!name || !message || !EMAIL_RE.test(email)) {
    return json({ error: "Please fill in all fields with a valid e-mail." }, 400);
  }
  if (name.length > 100 || email.length > 200 || message.length > 5000) {
    return json({ error: "Message is too long." }, 400);
  }

  const resend = new Resend(apiKey);
  const { error } = await resend.emails.send({
    from,
    to,
    replyTo: email,
    subject: `Portfolio: new message from ${name}`,
    text: `Name: ${name}\nE-mail: ${email}\n\n${message}`,
    html: `<p><strong>Name:</strong> ${escapeHtml(name)}<br><strong>E-mail:</strong> ${escapeHtml(email)}</p><p style="white-space:pre-wrap">${escapeHtml(message)}</p>`,
  });

  if (error) {
    console.error("Resend error:", error);
    return json({ error: "Sending failed. Please try again later." }, 502);
  }

  return json({ ok: true });
};
