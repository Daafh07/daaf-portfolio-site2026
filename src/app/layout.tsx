import type { Metadata } from "next";
import localFont from "next/font/local";
import "@fontsource/poppins/400.css";
import "@fontsource/poppins/500.css";
import "@fontsource/poppins/700.css";
import "./globals.css";
import { GlassCursor } from "@/components/GlassCursor";
import { Nav } from "@/components/Nav";
import { Footer } from "@/components/Footer";
import { introGateScript } from "@/components/intro/introGate";

// The two letters of ORANTIR, only used in its own section.
const manrope = localFont({ src: "../fonts/Manrope-Variable-latin.woff2", variable: "--font-manrope", weight: "200 800", display: "swap", preload: false });
const geist = localFont({ src: "../fonts/Geist-Variable-latin.woff2", variable: "--font-geist", weight: "100 900", display: "swap", preload: false });

const blur = localFont({
  src: "../fonts/Blur-Bold.ttf",
  variable: "--font-blur",
  weight: "700",
  display: "swap",
});

export const metadata: Metadata = {
  title: "Daaf Heijnekamp",
  description: "Creative developer and designer.",
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    // The intro gate script sets data-intro on <html> before hydration.
    <html lang="en" className={`${blur.variable} ${manrope.variable} ${geist.variable}`} suppressHydrationWarning>
      <head>
        <script dangerouslySetInnerHTML={{ __html: introGateScript }} />
        {/* Without JavaScript nothing can reveal itself, so show it. */}
        <noscript>
          <style>{`[data-reveal]{opacity:1!important;transform:none!important}.break-pane{display:none}[data-stage] .break-text,[data-stage] .orantir-logo,[data-stage] .orantir-logo *{opacity:1!important;transform:none!important}`}</style>
        </noscript>
      </head>
      <body>
        <Nav />
        {children}
        <Footer />
        <GlassCursor />
      </body>
    </html>
  );
}
