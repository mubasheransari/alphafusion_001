import type { Metadata } from "next";
import { Manrope, Syne } from "next/font/google";
import "./globals.css";
import Header from "@/components/Header";
import Footer from "@/components/Footer";
import { OG_IMAGE, SITE_URL } from "@/lib/content";

const heading = Syne({ variable: "--font-heading", subsets: ["latin"], weight: ["500", "600", "700", "800"] });
const body = Manrope({ variable: "--font-body", subsets: ["latin"] });

export const metadata: Metadata = {
  metadataBase: new URL(SITE_URL),
  title: "Alpha Fusion — Creative Digital Studio",
  description: "Alpha Fusion offers animation, digital marketing, web design, mobile apps.",
  openGraph: {
    title: "Alpha Fusion — Creative Digital Studio",
    description: "Animation, digital marketing, web & app development.",
    type: "website",
    images: [OG_IMAGE],
  },
  twitter: {
    card: "summary_large_image",
    title: "Alpha Fusion — Creative Digital Studio",
    description: "Animation, digital marketing, web & app development.",
    images: [OG_IMAGE],
  },
};

export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    <html lang="en" className={`${heading.variable} ${body.variable}`}>
      <body className="min-h-screen">
        <Header />
        <main>{children}</main>
        <Footer />
      </body>
    </html>
  );
}
