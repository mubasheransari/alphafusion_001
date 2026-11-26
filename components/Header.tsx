"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { useEffect, useRef, useState } from "react";
import { ChevronDown, Menu, X } from "lucide-react";
import Logo from "@/components/Logo";
import { services } from "@/lib/content";

export default function Header() {
  const pathname = usePathname();
  const [menu, setMenu] = useState(false);
  const [mobile, setMobile] = useState(false);
  const ref = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const close = (e: MouseEvent) => {
      if (ref.current && !ref.current.contains(e.target as Node)) setMenu(false);
    };
    document.addEventListener("mousedown", close);
    return () => document.removeEventListener("mousedown", close);
  }, []);

  const closeAll = () => {
    setMenu(false);
    setMobile(false);
  };
  const link = (href: string) =>
    `text-sm transition-colors hover:text-[#3b82f6] ${pathname === href ? "text-[#3b82f6]" : "text-[#9aa3b8]"}`;

  return (
    <header className="fixed inset-x-0 top-4 z-50 px-4">
      <div className="mx-auto max-w-6xl rounded-[28px] border border-white/[0.08] bg-[#0a1020]/55 backdrop-blur-xl">
        <div className="flex h-[60px] items-center justify-between px-5">
          <Logo onClick={closeAll} />

          <nav className="hidden items-center gap-7 md:flex">
            <div
              ref={ref}
              className="relative"
              onMouseEnter={() => setMenu(true)}
              onMouseLeave={() => setMenu(false)}
            >
              <button
                onClick={() => setMenu((v) => !v)}
                aria-expanded={menu}
                className={`flex items-center gap-1 text-sm transition-colors hover:text-[#3b82f6] ${
                  menu || pathname.startsWith("/services") ? "text-[#3b82f6]" : "text-[#9aa3b8]"
                }`}
              >
                Services <ChevronDown size={14} className={`transition-transform ${menu ? "rotate-180" : ""}`} />
              </button>
              {menu && (
                <div className="absolute left-1/2 top-full -translate-x-1/2 pt-4">
                  <div className="w-64 rounded-2xl border border-white/[0.08] bg-[#0a1020]/90 p-2 shadow-2xl backdrop-blur-xl">
                    {services.map((s) => (
                      <Link
                        key={s.slug}
                        href={`/services/${s.slug}`}
                        onClick={closeAll}
                        className="block rounded-xl px-3 py-2.5 text-sm text-[#9aa3b8] transition-colors hover:bg-white/5 hover:text-[#3b82f6]"
                      >
                        {s.name}
                      </Link>
                    ))}
                  </div>
                </div>
              )}
            </div>
            <Link href="/approach" className={link("/approach")}>Our Approach</Link>
            <Link href="/about" className={link("/about")}>About Us</Link>
            <Link href="/contact" className="btn-grad h-8 px-4 text-sm !text-white">Contact</Link>
          </nav>

          <button className="md:hidden" aria-label="Toggle menu" onClick={() => setMobile((v) => !v)}>
            {mobile ? <X size={22} /> : <Menu size={22} />}
          </button>
        </div>

        {mobile && (
          <div className="border-t border-white/[0.08] px-5 py-4 md:hidden">
            <p className="mb-1 text-xs uppercase tracking-widest text-[#9aa3b8]">Services</p>
            {services.map((s) => (
              <Link key={s.slug} href={`/services/${s.slug}`} onClick={closeAll} className="block py-2 text-sm text-[#cfd6e8]">
                {s.name}
              </Link>
            ))}
            <div className="mt-3 flex flex-col gap-1 border-t border-white/[0.08] pt-3">
              <Link href="/approach" onClick={closeAll} className="py-2 text-sm text-[#cfd6e8]">Our Approach</Link>
              <Link href="/about" onClick={closeAll} className="py-2 text-sm text-[#cfd6e8]">About Us</Link>
              <Link href="/contact" onClick={closeAll} className="btn-grad mt-2 h-10 text-sm !text-white">Contact</Link>
            </div>
          </div>
        )}
      </div>
    </header>
  );
}
