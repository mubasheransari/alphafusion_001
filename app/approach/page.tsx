import type { Metadata } from "next";
import Link from "next/link";
import { ArrowRight, ChartLine, Code2, Lightbulb, PenTool, Rocket, Search } from "lucide-react";
import { process } from "@/lib/content";

export const metadata: Metadata = {
  title: "Our Approach — Alpha Fusion",
  description: "How Alpha Fusion plans, creates and delivers results for every project.",
  openGraph: { title: "Our Approach — Alpha Fusion", description: "A simple, transparent process from idea to results." },
  twitter: { title: "Our Approach — Alpha Fusion", description: "A simple, transparent process from idea to results." },
};

const icons = [Search, Lightbulb, PenTool, Code2, Rocket, ChartLine];

export default function ApproachPage() {
  return (
    <>
      <section className="mx-auto max-w-6xl px-4 pt-36">
        <p className="text-xs font-medium uppercase tracking-[0.18em] text-[#2f64ee]">Our Approach</p>
        <h1 className="mt-5 max-w-3xl text-5xl font-extrabold leading-[1.05] tracking-tight text-[#eef1fb] md:text-6xl">
          Simple process. <span className="text-gradient">Powerful results.</span>
        </h1>
        <p className="mt-6 max-w-xl text-lg text-[#9099ac]">
          Every project follows a clear path, so you always know what&apos;s happening and what comes next.
        </p>
      </section>

      <section className="mx-auto mt-14 grid max-w-6xl gap-6 px-4 md:grid-cols-2 lg:grid-cols-3">
        {process.map((p, i) => {
          const Icon = icons[i];
          return (
            <div key={p.title} className="glass p-8">
              <div className="flex items-start justify-between">
                <span className="flex h-11 w-11 items-center justify-center rounded-xl bg-gradient-to-br from-[#1d3fbd] to-[#3f8cf5] text-[#050d24]">
                  <Icon size={18} />
                </span>
                <span className="text-gradient font-display text-3xl font-extrabold">{String(i + 1).padStart(2, "0")}</span>
              </div>
              <h3 className="mt-5 text-xl font-semibold text-white">{p.title}</h3>
              <p className="mt-2 text-sm leading-6 text-[#9099ac]">{p.text}</p>
            </div>
          );
        })}
      </section>

      <div className="mt-16 text-center">
        <Link href="/contact" className="btn-grad h-[44px] px-7 text-[15px] !text-white">
          Start your project <ArrowRight size={15} />
        </Link>
      </div>
    </>
  );
}
