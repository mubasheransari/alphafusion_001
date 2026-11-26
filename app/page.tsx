import Image from "next/image";
import Link from "next/link";
import { ArrowRight, Rocket, Sparkles, Users, Zap } from "lucide-react";
import Cta from "@/components/Cta";
import Marquee from "@/components/Marquee";
import { features, services } from "@/lib/content";

const featureIcons = [Zap, Users, Rocket];

export default function Home() {
  return (
    <>
      <section className="mx-auto grid max-w-6xl items-center gap-12 px-4 pb-24 pt-40 md:grid-cols-2 md:pt-44">
        <div>
          <span className="inline-flex items-center gap-2 rounded-full border border-[#2f64ee]/25 bg-[#2f64ee]/[0.06] px-3.5 py-1.5 text-xs text-[#3b6fe8]">
            <Sparkles size={13} /> Creative digital studio
          </span>
          <h1 className="mt-6 text-[clamp(2.75rem,6vw,4.5rem)] font-extrabold leading-none tracking-tight text-[#eef1fb]">
            We build brands in <span className="text-gradient">3D motion.</span>
          </h1>
          <p className="mt-7 max-w-md text-lg leading-7 text-[#9099ac]">
            Animation, marketing, websites and apps — everything your brand needs to stand out, in one place.
          </p>
<div className="mt-8 flex flex-wrap items-center gap-3">
  <Link href="/contact" className="btn-grad h-[49px] px-6 text-[15px] !text-white">
    Start a project <ArrowRight size={15} />
  </Link>
  <a href="#services" className="btn-dark h-[47px] px-6 text-[15px] !text-white">
    Our services
  </a>
</div>
        </div>

        <div className="tilt-stage relative">
          <div className="tilt relative aspect-[1.26/1] overflow-hidden rounded-[28px] bg-[#06102a]">
            <Image
              src="/assets/hero-shapes.jpg"
              alt="Chrome and glowing blue 3D shapes"
              fill
              priority
              sizes="(min-width: 768px) 540px, 100vw"
              className="object-cover"
            />
          </div>
          <div className="ghost-cube absolute -bottom-14 -left-8 hidden h-[104px] w-[110px] rounded-[30px] md:block" />
        </div>
      </section>

      <Marquee />

      <section id="services" className="mx-auto max-w-6xl scroll-mt-24 px-4 pt-28">
        <h2 className="text-4xl font-bold tracking-tight md:text-5xl">
          What we <span className="text-gradient">do</span>
        </h2>
        <p className="mt-3 text-base text-[#9099ac]">Pick a service to see the full details.</p>
        <div className="mt-12 grid items-start gap-6 md:grid-cols-2 lg:grid-cols-3">
          {services.map((s) => (
            <Link key={s.slug} href={`/services/${s.slug}`} className="glass lift group block overflow-hidden">
              <div className="relative aspect-[4/3] overflow-hidden">
                <Image
                  src={s.image}
                  alt={s.name}
                  fill
                  sizes="(min-width: 1024px) 357px, (min-width: 768px) 50vw, 100vw"
                  className="object-cover transition-transform duration-500 group-hover:scale-105"
                />
              </div>
              <div className="p-6">
                <h3 className="text-xl font-semibold tracking-tight text-white">{s.name}</h3>
                <p className="mt-2 text-sm leading-6 text-[#9099ac]">{s.short}</p>
                <span className="mt-3 inline-flex items-center gap-1.5 text-sm font-medium text-[#2f64ee]">
                  Explore <ArrowRight size={14} className="transition-transform group-hover:translate-x-1" />
                </span>
              </div>
            </Link>
          ))}
        </div>
      </section>

      <section className="mx-auto grid max-w-6xl gap-6 px-4 pt-24 md:grid-cols-3">
        {features.map((f, i) => {
          const Icon = featureIcons[i];
          return (
            <div key={f.title} className="glass p-8">
              <Icon size={24} strokeWidth={1.6} className="text-[#2f64ee]" />
              <h3 className="mt-5 text-lg font-semibold text-white">{f.title}</h3>
              <p className="mt-1.5 text-sm text-[#9099ac]">{f.text}</p>
            </div>
          );
        })}
      </section>

      <Cta />
    </>
  );
}
