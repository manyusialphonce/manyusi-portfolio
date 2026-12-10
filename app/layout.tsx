import type { Metadata, Viewport } from "next";
import "./globals.css";
import "./portfolio-refresh.css";
import { SiteHeader } from "@/components/site-header";
import { SiteFooter } from "@/components/site-footer";
import { Fraunces, IBM_Plex_Mono, Inter } from "next/font/google";

const inter = Inter({ subsets: ["latin"], variable: "--font-inter", display: "swap" });
const fraunces = Fraunces({ subsets: ["latin"], variable: "--font-fraunces", display: "swap" });
const plexMono = IBM_Plex_Mono({ subsets: ["latin"], weight: ["400", "500", "600"], variable: "--font-plex-mono", display: "swap" });

const siteUrl = process.env.NEXT_PUBLIC_SITE_URL ?? "https://manyusi-portfolio.pages.dev";

export const metadata: Metadata = {
  metadataBase: new URL(siteUrl),
  title: {
    default: "Asimwe Manyusi Alphonce — Full-Stack Engineer",
    template: "%s — Asimwe Manyusi Alphonce",
  },
  description:
    "The personal portfolio of Asimwe Manyusi Alphonce — Full-Stack Engineer, Product Builder and Systems Thinker based in Tanzania.",
  applicationName: "Asimwe Manyusi Alphonce Portfolio",
  openGraph: {
    type: "website",
    locale: "en_TZ",
    siteName: "Asimwe Manyusi Alphonce",
    title: "Asimwe Manyusi Alphonce — Full-Stack Engineer",
    description: "Full-stack engineering, product development and software systems by Asimwe Manyusi Alphonce.",
  },
  twitter: {
    card: "summary_large_image",
    title: "Asimwe Manyusi Alphonce — Full-Stack Engineer",
    description: "Full-stack engineering, product development and software systems by Asimwe Manyusi Alphonce.",
  },
  robots: { index: true, follow: true },
};

export const viewport: Viewport = {
  width: "device-width",
  initialScale: 1,
  themeColor: [
    { media: "(prefers-color-scheme: light)", color: "#f7f7f4" },
    { media: "(prefers-color-scheme: dark)", color: "#141918" },
  ],
};

export default function RootLayout({ children }: Readonly<{ children: React.ReactNode }>) {
  return (
    <html lang="en" suppressHydrationWarning>
      <body className={`${inter.variable} ${fraunces.variable} ${plexMono.variable}`}>
        <a className="skip-link" href="#main-content">Skip to content</a>
        <SiteHeader />
        <main id="main-content">{children}</main>
        <SiteFooter />
      </body>
    </html>
  );
}