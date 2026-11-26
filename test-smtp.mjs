import nodemailer from "nodemailer";
import { readFileSync } from "node:fs";

const env = Object.fromEntries(
  readFileSync(".env.local", "utf8")
    .split("\n").filter((l) => l.includes("="))
    .map((l) => [l.split("=")[0].trim(), l.split("=").slice(1).join("=").trim().replace(/^"|"$/g, "")])
);

const t = nodemailer.createTransport({
  host: env.SMTP_HOST,
  port: Number(env.SMTP_PORT),
  secure: Number(env.SMTP_PORT) === 465,
  auth: { user: env.SMTP_USER, pass: env.SMTP_PASS },
});

t.sendMail({
  from: `"Alpha Fusion Website" <${env.SMTP_USER}>`,
  to: env.CONTACT_TO || env.SMTP_USER,
  subject: "SMTP test",
  text: "If you can read this, sending works.",
})
  .then((r) => console.log("✅ Sent:", r.response))
  .catch((e) => console.log("❌", e.code, e.responseCode, e.message));