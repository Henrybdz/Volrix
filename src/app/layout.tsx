import type { Metadata } from "next";
import { Inter, Outfit, Syne } from "next/font/google";
import { SiteHeader } from "@/components/SiteHeader";
import { SiteFooter } from "@/components/SiteFooter";
import { UnlockSync } from "@/components/UnlockSync";
import { BRAND } from "@/lib/brand";
import { createMetadata } from "@/lib/seo";
import "./globals.css";

const inter = Inter({
  variable: "--font-inter",
  subsets: ["latin"],
  display: "swap",
});

const outfit = Outfit({
  variable: "--font-outfit",
  subsets: ["latin"],
  display: "swap",
});

const syne = Syne({
  variable: "--font-syne",
  subsets: ["latin"],
  display: "swap",
});

export const metadata: Metadata = {
  ...createMetadata({
    title: `${BRAND.name} — ${BRAND.tagline}`,
    description: BRAND.short,
    path: "/",
  }),
  icons: {
    icon: "/volrix-icon.png",
    apple: "/volrix-icon.png",
  },
};

export default function RootLayout({ children }: Readonly<{ children: React.ReactNode }>) {
  return (
    <html lang="fr" suppressHydrationWarning>
      <body
        className={`${inter.variable} ${outfit.variable} ${syne.variable} antialiased`}
        suppressHydrationWarning
      >
        <div className="app-shell">
          <UnlockSync />
          <SiteHeader />
          <main className="app-main">{children}</main>
          <SiteFooter />
        </div>
      </body>
    </html>
  );
}
