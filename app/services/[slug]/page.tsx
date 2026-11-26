import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { notFound } from "next/navigation";
import { ArrowRight, Check } from "lucide-react";
import { services } from "@/lib/content";

export function generateStaticParams() {
  return services.map((s) => ({ slug: s.slug }));
}

export async function generateMetadata({ params }: PageProps<"/services/[slug]">): Promise<Metadata> {
  const { slug } = await params;
  const s = services.find((x) => x.slug === slug);
  if (!s) return {};
  const title = `${s.name} — Alpha Fusion`;
  return {
    title,
    description: s.description,
    openGraph: { title, description: s.description },
    twitter: { title, description: s.description },
  };
}

export default async function ServicePage({ params }: PageProps<"/services/[slug]">) {
  const { slug } = await params;
  const s = services.find((x) => x.slug === slug);
  if (!s) notFound();
  const others = services.filter((x) => x.slug !== s.slug);

  return (
    <>
      <section className="mx-auto grid max-w-6xl items-center gap-12 px-4 pb-20 pt-40 md:grid-cols-2">
        <div>
          <p className="text-xs font-medium uppercase tracking-[0.18em] text-[#2f64ee]">Service</p>
          <h1 className="mt-5 text-5xl font-extrabold leading-[1.2] tracking-tight text-[#eef1fb] md:text-[64px]">
            {s.name}
          </h1>
          <p className="mt-6 max-w-md text-lg leading-7 text-[#9099ac]">{s.description}</p>
          <Link href="/contact" className="btn-grad mt-8 h-[44px] px-6 text-[15px] !text-white">
            Get a free quote <ArrowRight size={15} />
          </Link>
        </div>
        <div className="tilt-stage relative z-10">
          <div className="tilt relative aspect-square overflow-hidden rounded-[28px] bg-[#030a1e]">
            <Image src={s.image} alt={s.name} fill priority sizes="(min-width: 768px) 540px, 100vw" className="object-contain" />
          </div>
        </div>
      </section>

      <section className="mx-auto max-w-6xl px-4 pt-16">
        <h2 className="text-4xl font-bold tracking-tight">
          What&apos;s <span className="text-gradient">included</span>
        </h2>
        <div className="mt-8 grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
          {s.included.map((i) => (
            <div key={i.title} className="glass p-6">
              <Check size={18} className="text-[#2f64ee]" />
              <h3 className="mt-4 text-base font-semibold text-white">{i.title}</h3>
              <p className="mt-1.5 text-sm leading-5 text-[#9099ac]">{i.text}</p>
            </div>
          ))}
        </div>
      </section>

      <section className="mx-auto max-w-6xl px-4 pt-24">
        <h2 className="text-4xl font-bold tracking-tight">
          How it <span className="text-gradient">works</span>
        </h2>
        <div className="mt-8 grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
          {s.steps.map((step, i) => (
            <div key={step} className="glass p-6">
              <span className="text-gradient font-display text-4xl font-extrabold">{String(i + 1).padStart(2, "0")}</span>
              <p className="mt-3 text-base font-semibold text-white">{step}</p>
            </div>
          ))}
        </div>
      </section>

      <section className="mx-auto max-w-6xl px-4 pt-24">
        <h3 className="text-2xl font-semibold tracking-tight">Other services</h3>
        <div className="mt-6 flex flex-wrap gap-3">
          {others.map((o) => (
            <Link
              key={o.slug}
              href={`/services/${o.slug}`}
              className="rounded-full border border-white/[0.08] bg-white/[0.04] px-4 py-2 text-sm text-white transition-colors hover:border-[#3b82f6]/70 hover:bg-[#3b82f6]/10 hover:text-[#3b82f6]"
            >
              {o.name}
            </Link>
          ))}
        </div>
      </section>
    </>
  );
}
