"use server";

import nodemailer from "nodemailer";

export type ContactState = { ok: boolean; error?: string };

const esc = (s: string) =>
  s.replace(/[&<>"']/g, (c) => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" })[c]!);

export async function sendContact(_prev: ContactState, formData: FormData): Promise<ContactState> {
  // Honeypot: real visitors never fill this hidden field
  if (formData.get("website")) return { ok: true };

  const name = String(formData.get("name") ?? "").trim();
  const email = String(formData.get("email") ?? "").trim();
  const service = String(formData.get("service") ?? "").trim();
  const message = String(formData.get("message") ?? "").trim();

  if (!name || !message || !/^\S+@\S+\.\S+$/.test(email)) {
    return { ok: false, error: "Please fill in all fields with a valid email." };
  }
  if (name.length > 100 || email.length > 200 || message.length > 5000) {
    return { ok: false, error: "One of the fields is too long." };
  }

  const { SMTP_HOST, SMTP_PORT, SMTP_USER, SMTP_PASS, CONTACT_TO } = process.env;
  if (!SMTP_HOST || !SMTP_USER || !SMTP_PASS) {
    console.error("Contact form: SMTP_HOST / SMTP_USER / SMTP_PASS are not set.");
    return { ok: false, error: "Email service is not configured yet. Please message us on WhatsApp." };
  }

  const port = Number(SMTP_PORT ?? 465);
  const transporter = nodemailer.createTransport({
    host: SMTP_HOST,
    port,
    secure: port === 465, // SSL on 465, STARTTLS on 587
    auth: { user: SMTP_USER, pass: SMTP_PASS },
  });

  const safeName = name.replace(/["\r\n]/g, "");

  try {
    // 1) Notification to you
    await transporter.sendMail({
      from: `"Alpha Fusion Website" <${SMTP_USER}>`, // must be the Hostinger mailbox itself
      to: CONTACT_TO || SMTP_USER,
      replyTo: `"${safeName}" <${email}>`, // Reply goes straight to the visitor
      subject: `New project enquiry: ${service || "General"} — ${safeName}`,
      text: `Name: ${name}\nEmail: ${email}\nService: ${service}\n\n${message}`,
      html: `
        <h2>New enquiry from alphafusionltd.com</h2>
        <p><b>Name:</b> ${esc(name)}</p>
        <p><b>Email:</b> ${esc(email)}</p>
        <p><b>Service:</b> ${esc(service)}</p>
        <p><b>Message:</b></p>
        <p>${esc(message).replace(/\n/g, "<br>")}</p>`,
    });

    // 2) Auto-reply to the visitor (best effort: a failure here should not fail the form)
    try {
      await transporter.sendMail({
        from: `"Alpha Fusion" <${SMTP_USER}>`,
        to: email,
        subject: "We got your message — Alpha Fusion",
        text: `Hi ${name},\n\nThanks for reaching out! We'll reply within 24 hours.\n\n— Alpha Fusion`,
      });
    } catch (e) {
      console.error("Auto-reply failed:", e);
    }

    return { ok: true };
  } catch (err) {
    console.error("Contact mail error:", err);
    return { ok: false, error: "Something went wrong. Please try again or message us on WhatsApp." };
  }
}
