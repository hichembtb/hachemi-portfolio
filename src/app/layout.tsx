import type { Metadata, Viewport } from "next";
import { siteConfig } from "@/data/siteConfig";
import { Navbar } from "@/components/layout/Navbar";
import { Footer } from "@/components/layout/Footer";
import { Companion } from "@/components/companion/Companion";
import { ThemeScript } from "@/themes/ThemeScript";
import { defaultTheme } from "@/themes/config";
import { archivo, bricolage, dmSans } from "./fonts";
import "./globals.css";
import "@/themes/playful.css";

const siteUrl = process.env.NEXT_PUBLIC_SITE_URL || "https://hachemibtb.netlify.app";

export const metadata: Metadata = {
  metadataBase: new URL(siteUrl),
  title: {
    default: `${siteConfig.name} (${siteConfig.handle}) — ${siteConfig.title}`,
    template: `%s | ${siteConfig.name}`,
  },
  description: siteConfig.tagline,
  keywords: [
    "Hachemi Boutalbi",
    "hechcode",
    "hichembtb",
    "Mobile Developer",
    "Flutter Developer",
    "Dart Engineer",
    "Firebase",
    "Bloc",
    "Cubit",
    "Android Developer",
    "POPO Grocery Delivery",
    "Software Engineer",
    "Cross-Platform Mobile Apps",
  ],
  authors: [{ name: siteConfig.name, url: siteConfig.links.linkedin }],
  creator: siteConfig.name,
  openGraph: {
    type: "website",
    locale: "en_US",
    url: siteUrl,
    title: `${siteConfig.name} — ${siteConfig.title}`,
    description: siteConfig.tagline,
    siteName: `${siteConfig.name} Portfolio`,
    images: [
      {
        url: "/images/brand/og.png",
        width: 1200,
        height: 630,
        alt: `${siteConfig.name} — ${siteConfig.title}`,
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title: `${siteConfig.name} — ${siteConfig.title}`,
    description: siteConfig.tagline,
    images: ["/images/brand/og.png"],
  },
  robots: {
    index: true,
    follow: true,
  },
};

export const viewport: Viewport = {
  themeColor: "#0a0a0a",
  width: "device-width",
  initialScale: 1,
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    // The theme script edits data-theme before React hydrates.
    <html
      lang="en"
      className="dark scroll-smooth"
      data-scroll-behavior="smooth"
      data-theme={defaultTheme}
      suppressHydrationWarning
    >
      <head>
        <ThemeScript />
      </head>
      <body className={`editorial ${archivo.variable} ${bricolage.variable} ${dmSans.variable} min-h-screen flex flex-col bg-canvas text-fg-100 antialiased`}>
        <Navbar />
        <main className="flex-1">{children}</main>
        <Footer />
        <Companion />
      </body>
    </html>
  );
}
