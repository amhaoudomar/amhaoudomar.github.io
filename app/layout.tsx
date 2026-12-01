import type { Metadata, Viewport } from "next";
import { Courier_Prime, Inter_Tight } from "next/font/google";
import Cursor from "@/components/Cursor";
import Header from "@/components/Header";
import SmoothScroll from "@/components/SmoothScroll";
import { site } from "@/content";
import "./globals.css";

/* Fonts: swap here. --ff-display = big titles (light + bold italic), --ff-mono = typewriter text. */
const display = Inter_Tight({ subsets: ["latin"], weight: ["300", "400", "500", "800"], style: ["normal", "italic"], variable: "--ff-display", display: "swap" });
const mono = Courier_Prime({ subsets: ["latin"], weight: ["400", "700"], variable: "--ff-mono", display: "swap" });

const title = `${site.firstName} ${site.lastName} — ${site.role}`;

export const metadata: Metadata = {
  metadataBase: new URL(site.url),
  title,
  description: site.description,
  openGraph: { type: "website", title, description: site.description, images: [{ url: site.ogImage, width: 1200, height: 630, alt: title }] },
  twitter: { card: "summary_large_image", title, description: site.description, images: [site.ogImage] },
};

export const viewport: Viewport = { themeColor: "#f2f0e9" };

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en" className={`${display.variable} ${mono.variable}`}>
      <body>
        <a href="#main" className="sr-only focus:not-sr-only focus:fixed focus:left-4 focus:top-4 focus:z-[90] focus:bg-lime focus:px-3 focus:py-2 focus:text-ink">
          Skip to content
        </a>
        <SmoothScroll>
          <Header />
          <main id="main">{children}</main>
        </SmoothScroll>
        <Cursor />
      </body>
    </html>
  );
}
