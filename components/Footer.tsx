import Link from "next/link";
import { ArrowRight } from "lucide-react";
import Logo from "@/components/Logo";
import { services } from "@/lib/content";

export default function Footer() {
  return (
    <footer className="mt-28 border-t border-white/[0.06]">
      <div className="mx-auto max-w-6xl px-4 pb-8 pt-16 sm:px-0">
        <div className="grid gap-8 md:grid-cols-3">
          <div>
            <Logo />
            <p className="mt-3 text-sm text-[#9099ac]">
              Creative studio for animation, marketing, web and apps.
            </p>
          </div>

          <div>
            <h4 className="mb-3 text-sm font-semibold text-white">Services</h4>
            <ul className="space-y-2 text-sm text-[#9099ac]">
              {services.map((s) => (
                <li key={s.slug}>
                  <Link
                    href={`/services/${s.slug}`}
                    className="transition-colors hover:text-[#3b82f6]"
                  >
                    {s.name}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          <div>
            <h4 className="mb-3 text-sm font-semibold text-white">Get in touch</h4>
            <p className="mb-4 max-w-[260px] text-sm text-[#9099ac]">
              Have an idea? Tell us about it and we&apos;ll reply within 24 hours.
            </p>
            <Link href="/contact" className="btn-grad group h-11 px-6 text-sm !text-white">
              Start a project
              <ArrowRight
                size={16}
                className="transition-transform duration-300 group-hover:translate-x-1"
              />
            </Link>
          </div>
        </div>

        <p className="mt-10 text-xs text-[#9099ac]">
          © 2026 Alpha Fusion. All rights reserved.
        </p>
      </div>
    </footer>
  );
}