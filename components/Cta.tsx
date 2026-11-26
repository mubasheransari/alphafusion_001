import Link from "next/link";
import { ArrowRight } from "lucide-react";

export default function Cta() {
  return (
    <section className="mx-auto max-w-6xl px-4 pt-28">
      <div className="relative overflow-hidden rounded-[28px] bg-gradient-to-r from-[#1e45d2] via-[#2f6cf0] to-[#58b3fb] p-10 md:p-16">
        <h2 className="max-w-xl font-display text-4xl font-extrabold leading-[1.08] text-[#050d24] md:text-[44px]">
          Ready to bring your idea to life?
        </h2>
        <Link
          href="/contact"
          className="mt-6 inline-flex h-11 items-center gap-2 rounded-full bg-[#050914] px-6 text-sm font-semibold text-white transition-transform hover:scale-105"
        >
          Let&apos;s talk <ArrowRight size={15} />
        </Link>
        <div className="ghost-cube absolute right-14 top-10 hidden h-28 w-28 rounded-[28px] md:block" />
      </div>
    </section>
  );
}
