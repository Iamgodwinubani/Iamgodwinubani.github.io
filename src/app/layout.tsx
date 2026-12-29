import type { Metadata, Viewport } from "next";
import Script from "next/script";
import { GeistSans } from "geist/font/sans";
import { site } from "@/content/site";
import { JsonLd } from "@/components/seo/JsonLd";
import { siteGraph } from "@/lib/structured-data";
import "./globals.css";

export const metadata: Metadata = {
  metadataBase: new URL(site.url),
  title: {
    default: site.title,
    template: `%s | ${site.name}`,
  },
  description: site.description,
  applicationName: site.name,
  authors: [{ name: site.fullName, url: site.url }],
  creator: site.fullName,
  keywords: [
    "Godwin Ubani",
    "Godwin Ubani Onyemuwa",
    "Technopreneur",
    "Software engineer",
    "Business leader",
    "African technology companies",
    "AI",
    "Cybersecurity",
    "Renewable energy",
    "Sunbell",
    "ChickTrybe",
    "Vetted",
    "Shield Up book",
    "Online safety guide",
    "Founder",
  ],
  category: "technology",
  alternates: { canonical: "/" },
  openGraph: {
    type: "website",
    url: site.url,
    siteName: site.name,
    title: site.title,
    description: site.description,
    locale: "en_US",
  },
  twitter: {
    card: "summary_large_image",
    title: site.title,
    description: site.description,
  },
  robots: { index: true, follow: true },
};

export const viewport: Viewport = {
  themeColor: "#ffffff",
  colorScheme: "light",
};

export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    <html lang="en" className={`${GeistSans.variable} antialiased`}>
      <body className="flex min-h-dvh flex-col">
        <JsonLd data={siteGraph()} />
        {children}
        {/* Sunbell chat assistant, on every page. Loads after the page so it never slows it down. */}
        <Script src="https://sunbell.app/widget.js" data-assistant={site.assistantId} strategy="lazyOnload" />
      </body>
    </html>
  );
}
