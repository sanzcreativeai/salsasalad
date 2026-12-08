import type { Metadata, Viewport } from "next";
import "@fontsource-variable/playfair-display";
import "@fontsource-variable/dm-sans";
import "./globals.css";
import Nav from "@/components/Nav";
import Footer from "@/components/Footer";
import Motion from "@/components/Motion";
import Preloader from "@/components/Preloader";
import ScrollProgress from "@/components/ScrollProgress";
import PageCurtain from "@/components/PageCurtain";
import FloatingWhatsApp from "@/components/FloatingWhatsApp";
import { OrderProvider } from "@/components/OrderProvider";
import { BRAND } from "@/lib/data";
import { KEYWORDS, SITE_URL, jsonLd, localBusinessLd, pageMeta, websiteLd } from "@/lib/seo";

const home = pageMeta("home");

export const metadata: Metadata = {
  metadataBase: new URL(SITE_URL),
  title: { default: home.title, template: "%s · Salsa Salad" },
  description: home.description,
  keywords: KEYWORDS,
  applicationName: BRAND.name,
  authors: [{ name: BRAND.name }],
  creator: BRAND.name,
  publisher: BRAND.name,
  category: "Food & Drink",
  alternates: home.alternates,
  openGraph: home.openGraph,
  twitter: home.twitter,
  robots: {
    index: true,
    follow: true,
    googleBot: { index: true, follow: true, "max-image-preview": "large", "max-snippet": -1 },
  },
  icons: {
    icon: [{ url: "/favicon.ico" }, { url: "/favicon-64.png", type: "image/png", sizes: "64x64" }],
    apple: "/apple-touch-icon.png",
  },
  formatDetection: { telephone: true, address: true },
};

export const viewport: Viewport = {
  themeColor: "#1D492E",
  width: "device-width",
  initialScale: 1,
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en-IN" className="no-js">
      <body>
        <script type="application/ld+json" dangerouslySetInnerHTML={jsonLd(localBusinessLd())} />
        <script type="application/ld+json" dangerouslySetInnerHTML={jsonLd(websiteLd())} />
        <Preloader />
        <ScrollProgress />
        <PageCurtain />
        <OrderProvider>
          <Nav />
          <main id="main">{children}</main>
          <Footer />
          <FloatingWhatsApp />
        </OrderProvider>
        <Motion />
      </body>
    </html>
  );
}
