import type { Metadata } from "next";
import { MessageCircle } from "lucide-react";
import ContactForm from "@/components/ContactForm";
import { WHATSAPP_DISPLAY, WHATSAPP_NUMBER } from "@/lib/content";

export const metadata: Metadata = {
  title: "Contact Alpha Fusion — Start Your Project",
  description: "Tell us about your project and get a free quote from Alpha Fusion.",
  openGraph: { title: "Contact Alpha Fusion", description: "Get a free quote for animation, marketing, web or apps." },
  twitter: { title: "Contact Alpha Fusion", description: "Get a free quote for animation, marketing, web or apps." },
};

export default function ContactPage() {
  return (
    <section className="mx-auto grid max-w-6xl items-start gap-12 px-4 pt-36 md:grid-cols-2">
      <div className="pt-1">
        <h1 className="text-5xl font-extrabold leading-none tracking-tight text-[#eef1fb] md:text-6xl">
          Let&apos;s build <span className="text-gradient">together.</span>
        </h1>
        <p className="mt-7 max-w-md text-lg text-[#9099ac]">Tell us what you need — we&apos;ll reply within 24 hours.</p>
        <a
          href={`https://wa.me/${WHATSAPP_NUMBER}`}
          className="mt-8 inline-flex items-center gap-3 text-base text-white transition-colors hover:text-[#3b82f6]"
        >
          <MessageCircle size={20} className="text-[#2f64ee]" strokeWidth={1.6} />
          WhatsApp: {WHATSAPP_DISPLAY}
        </a>
      </div>
      <ContactForm />
    </section>
  );
}
