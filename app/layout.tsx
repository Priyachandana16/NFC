import type { Metadata, Viewport } from "next";
import { Footer, Header } from "@/components/SiteChrome";
import Wishlist from "@/components/Wishlist";
import { site } from "@/lib/site";
import { fontClasses } from "./fonts";
import "./globals.css";

export const metadata: Metadata = {
  metadataBase: new URL(site.url),
  title: site.title,
  description: site.description,
  applicationName: site.name,
  manifest: "/manifest.webmanifest",
  openGraph: {
    title: site.title,
    description: site.description,
    siteName: site.name,
    type: "website",
    locale: "en_IN",
  },
  twitter: { card: "summary_large_image", title: site.title, description: site.description },
};

export const viewport: Viewport = {
  themeColor: "#CFDFF7",
  width: "device-width",
  initialScale: 1,
};

export default function RootLayout({ children }: Readonly<{ children: React.ReactNode }>) {
  return (
    <html lang="en-IN" className={fontClasses}>
      <body>
        <div id="top" />
        <a href="#main" className="skip">
          Skip to content
        </a>
        <Header />
        {children}
        <Footer />
        <Wishlist />
      </body>
    </html>
  );
}
