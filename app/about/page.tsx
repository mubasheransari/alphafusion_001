import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { ArrowRight } from "lucide-react";
import { beliefs, stats } from "@/lib/content";

export const metadata: Metadata = {
  title: "About Us — Alpha Fusion",
  description: "Meet Alpha Fusion — a creative studio for animation, marketing, web and apps.",
  openGraph: { title: "About Alpha Fusion", description: "Who we are, what we believe and why clients choose us." },
  twitter: { title: "About Alpha Fusion", description: "Who we are, what we believe and why clients choose us." },
};

export default function AboutPage() {
  return (
    <>
      <section className="mx-auto grid max-w-6xl items-center gap-12 px-4 pt-36 md:grid-cols-2">
        <div>
          <p className="text-xs font-medium uppercase tracking-[0.18em] text-[#2f64ee]">About Us</p>
          <h1 className="mt-5 text-5xl font-extrabold leading-[1.05] tracking-tight text-[#eef1fb] md:text-6xl">
            Where ideas fuse with <span className="text-gradient">technology.</span>
          </h1>
          <p className="mt-6 max-w-md text-lg leading-7 text-[#9099ac]">
            Alpha Fusion is a creative digital studio. We help businesses grow through animation, digital marketing,
            websites and mobile apps — all under one roof.
          </p>
        </div>
        <div className="tilt-stage">
          <div className="tilt relative aspect-[1.26/1] overflow-hidden rounded-[28px] bg-[#06102a]">
            <Image src="/assets/hero-3d.jpg" alt="3D shapes" fill sizes="(min-width: 768px) 540px, 100vw" className="object-cover" />
          </div>
        </div>
      </section>

      <section className="mx-auto mt-20 grid max-w-6xl grid-cols-2 gap-6 px-4 md:grid-cols-4">
        {stats.map((s) => (
          <div key={s.label} className="glass p-6">
            <div className="text-gradient font-display text-4xl font-extrabold">{s.value}</div>
            <div className="mt-1 text-sm text-[#9099ac]">{s.label}</div>
          </div>
        ))}
      </section>

      <section className="mx-auto max-w-6xl px-4 pt-24">
        <h2 className="text-4xl font-bold tracking-tight">
          What we <span className="text-gradient">believe</span>
        </h2>
        <div className="mt-8 grid gap-6 md:grid-cols-3">
          {beliefs.map((b) => (
            <div key={b.title} className="glass p-8">
              <h3 className="text-lg font-semibold text-white">{b.title}</h3>
              <p className="mt-1.5 text-sm text-[#9099ac]">{b.text}</p>
            </div>
          ))}
        </div>
        <div className="mt-14 text-center">
          <Link href="/contact" className="btn-grad h-[44px] px-7 text-[15px] !text-white">
            Work with us <ArrowRight size={15} />
          </Link>
        </div>
      </section>
    </>
  );
}
