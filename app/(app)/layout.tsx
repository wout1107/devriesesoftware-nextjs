import type { Metadata } from "next";
import { Inter, Poppins, JetBrains_Mono } from "next/font/google";
import "./globals.css";
import SiteChrome from "@/components/site/SiteChrome";
import SiteFooter from "@/components/site/SiteFooter";
import CookieBanner from "@/components/CookieBanner";
import ScrollToTop from "@/components/ScrollToTop";
import SmoothScrollProvider from "@/components/animations/SmoothScrollProvider";
import ScrollFX from "@/components/animations/ScrollFX";
import {
  jsonLdScript,
  organizationJsonLd,
  websiteJsonLd,
} from "@/lib/seo/jsonLd";

export const revalidate = 3600;

const inter = Inter({
  subsets: ["latin"],
  display: "swap",
  preload: true,
  variable: "--font-body",
});

const poppins = Poppins({
  subsets: ["latin"],
  weight: ["400", "500", "600", "700", "800"],
  display: "swap",
  preload: true,
  variable: "--font-heading",
});

const jetbrains = JetBrains_Mono({
  subsets: ["latin"],
  weight: ["400", "500"],
  display: "swap",
  variable: "--font-mono",
});

const GOOGLE_SITE_VERIFICATION = process.env.NEXT_PUBLIC_GOOGLE_SITE_VERIFICATION;
const BING_SITE_VERIFICATION = process.env.NEXT_PUBLIC_BING_SITE_VERIFICATION;

export const metadata: Metadata = {
  metadataBase: new URL("https://devriesesoftware.be"),
  // Geen title.template: de meeste pagina's zetten "| Devriese Software" zelf al in de titel.
  title: "Devriese Software — Digitalisatie & automatisatie voor KMO's",
  description:
    "Wij digitaliseren en automatiseren bedrijfsprocessen: Odoo ERP, software op maat, cybersecurity en managed hosting. Team van 5 specialisten uit Tielt.",
  keywords: [
    "digitalisering bedrijfsprocessen",
    "procesautomatisering",
    "Odoo implementatie",
    "Odoo development",
    "software op maat",
    "cybersecurity KMO",
    "managed hosting",
    "serverbeheer",
    "webapplicatie laten maken",
    "website laten maken",
    "Vlaanderen",
    "Tielt",
  ],
  authors: [{ name: "Devriese Software" }],
  creator: "Devriese Software",
  publisher: "Devriese Software",
  applicationName: "Devriese Software",
  category: "technology",
  robots: {
    index: true,
    follow: true,
    googleBot: {
      index: true,
      follow: true,
      "max-video-preview": -1,
      "max-image-preview": "large",
      "max-snippet": -1,
    },
  },
  ...(GOOGLE_SITE_VERIFICATION || BING_SITE_VERIFICATION
    ? {
        verification: {
          ...(GOOGLE_SITE_VERIFICATION ? { google: GOOGLE_SITE_VERIFICATION } : {}),
          ...(BING_SITE_VERIFICATION
            ? { other: { "msvalidate.01": BING_SITE_VERIFICATION } }
            : {}),
        },
      }
    : {}),
  openGraph: {
    type: "website",
    locale: "nl_BE",
    url: "https://devriesesoftware.be",
    siteName: "Devriese Software",
    title: "Devriese Software — Digitalisatie & automatisatie voor KMO's",
    description:
      "Odoo ERP, software op maat, procesautomatisering, cybersecurity en managed hosting. Eén aanspreekpunt, een team van vijf.",
    images: [
      {
        url: "/assets/devriesesoftware.webp",
        width: 1200,
        height: 630,
        alt: "Devriese Software",
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title: "Devriese Software — Digitalisatie & automatisatie voor KMO's",
    description:
      "Odoo ERP, software op maat, procesautomatisering, cybersecurity en managed hosting uit Tielt.",
    images: ["/assets/devriesesoftware.webp"],
  },
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="nl">
      <body className={`${inter.variable} ${poppins.variable} ${jetbrains.variable}`}>
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={jsonLdScript(organizationJsonLd())}
        />
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={jsonLdScript(websiteJsonLd())}
        />
        <ScrollToTop />
        <SiteChrome />
        <ScrollFX />
        <SmoothScrollProvider>
          <div className="content-wrapper">{children}</div>
          <SiteFooter />
        </SmoothScrollProvider>
        <CookieBanner />
      </body>
    </html>
  );
}
