"use client";

import { useActionState } from "react";
import { ChevronDown } from "lucide-react";
import { sendContact, type ContactState } from "@/app/actions/contact";
import { services } from "@/lib/content";

const field =
  "w-full rounded-2xl border border-white/[0.08] bg-white/[0.04] px-4 py-3.5 text-[15px] text-white outline-none transition-colors placeholder:text-[#6b7488] focus:border-[#3b82f6]/70";

const initial: ContactState = { ok: false };

export default function ContactForm() {
  const [state, action, pending] = useActionState(sendContact, initial);

  if (state.ok)
    return (
      <div className="glass rounded-[28px] p-10 text-center">
        <h2 className="font-display text-2xl font-bold">Thank you!</h2>
        <p className="mt-2 text-[#9099ac]">We&apos;ll get back to you within 24 hours.</p>
      </div>
    );

  return (
    <form action={action} className="glass space-y-4 rounded-[28px] p-8">
      {/* honeypot — hidden from humans, bots fill it */}
      <input type="text" name="website" tabIndex={-1} autoComplete="off" className="hidden" aria-hidden />

      <input required name="name" placeholder="Your name" className={field} />
      <input required type="email" name="email" placeholder="Email" className={field} />
      <div className="relative">
        <select required name="service" defaultValue="" className={`${field} appearance-none font-medium`}>
          <option value="" disabled>
            Select a service
          </option>
          {services.map((s) => (
            <option key={s.slug} value={s.name} className="bg-[#0a1020]">
              {s.name}
            </option>
          ))}
        </select>
        <ChevronDown size={15} className="pointer-events-none absolute right-4 top-1/2 -translate-y-1/2 text-[#9099ac]" />
      </div>
      <textarea required name="message" rows={4} placeholder="Tell us about your project" className={field} />

      {state.error && (
        <p role="alert" className="text-sm text-red-400">
          {state.error}
        </p>
      )}

      <button
  type="submit"
  disabled={pending}
  className="btn-grad h-12 w-full text-[15px] text-white disabled:opacity-60"
>
  {pending ? "Sending…" : "Send message"}
</button>
    </form>
  );
}
