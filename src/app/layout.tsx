import type { Metadata, Viewport } from "next";
import { fontVariables } from "@/lib/fonts";
import { MotionProvider } from "@/components/animations/Motion";
import { RevealObserver } from "@/components/animations/RevealObserver";
import "./globals.css";

export const metadata: Metadata = {
  metadataBase: new URL(process.env.NEXT_PUBLIC_SITE_URL ?? "http://localhost:3000"),
  title: {
    default: "Atelier 120 — Premium Industry Landing Page Templates",
    template: "%s · Atelier 120",
  },
  description:
    "120 individually art-directed Next.js landing page templates across 12 local-business industries: salons, trades, garages, gyms, boutiques, restaurants, rentals, clinics and more.",
  openGraph: {
    type: "website",
    siteName: "Atelier 120",
    title: "Atelier 120 — Premium Industry Landing Page Templates",
    description: "120 individually art-directed landing pages across 12 industries.",
  },
};

export const viewport: Viewport = {
  themeColor: "#0c0c0d",
};

export default function RootLayout({ children }: Readonly<{ children: React.ReactNode }>) {
  return (
    <html lang="en" className={fontVariables} data-scroll-behavior="smooth">
      <body className="min-h-dvh bg-ink">
        <a
          href="#main"
          className="sr-only focus:not-sr-only focus:fixed focus:top-3 focus:left-3 focus:z-[200] focus:rounded-full focus:bg-white focus:px-4 focus:py-2 focus:text-black"
        >
          Skip to content
        </a>
        <MotionProvider>{children}</MotionProvider>
        <RevealObserver />
      </body>
    </html>
  );
}
