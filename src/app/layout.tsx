import type { Metadata } from "next";
import { Numans, Palanquin } from "next/font/google";
import "./globals.css";
import Header from "@/components/Header";
import Footer from "@/components/Footer";
import Analytics, { GTM_ID } from "@/components/Analytics";
import { SITE } from "@/lib/site";
import { hairSalonSchema, websiteSchema } from "@/lib/structured-data";

const numans = Numans({
  variable: "--font-numans",
  subsets: ["latin"],
  weight: "400",
  display: "swap",
});

const palanquin = Palanquin({
  variable: "--font-palanquin",
  subsets: ["latin"],
  weight: ["400", "500", "600", "700"],
  display: "swap",
});

export const metadata: Metadata = {
  metadataBase: new URL(SITE.url),
  title: `Hair Extensions & Color Salon in ${SITE.city}, ${SITE.region} | ${SITE.shortName}`,
  description: SITE.defaultDescription,
  alternates: {
    canonical: "/",
  },
  openGraph: {
    title: `${SITE.name} | Hair Extensions for Every Budget`,
    description: SITE.defaultDescription,
    url: "/",
    siteName: SITE.name,
    images: [{ url: "/images/AVCalla-Lisa-4.jpg", width: 1200, height: 800, alt: `${SITE.name} hair color styling` }],
    locale: "en_US",
    type: "website",
  },
  twitter: {
    card: "summary_large_image",
    title: `${SITE.name} | Hair Extensions for Every Budget`,
    description: SITE.defaultDescription,
    images: ["/images/AVCalla-Lisa-4.jpg"],
  },
  verification: {
    google: "HfTeadmoV7kywJ2M2NpjO4UFdciwkgvI_rmOy1VdjMQ",
    other: { "msvalidate.01": "A57FDC4EF5A53D1AEC7D59E385903E64" },
  },
};

export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    <html lang="en-US" className={`${numans.variable} ${palanquin.variable} h-full`}>
      <body className="flex min-h-full flex-col bg-white text-ink antialiased">
        <noscript>
          <iframe
            src={`https://www.googletagmanager.com/ns.html?id=${GTM_ID}`}
            height="0"
            width="0"
            style={{ display: "none", visibility: "hidden" }}
          />
        </noscript>
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(hairSalonSchema()) }}
        />
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(websiteSchema()) }}
        />
        <Analytics />
        <a
          href="#main-content"
          className="sr-only focus:not-sr-only focus:fixed focus:top-2 focus:left-2 focus:z-50 focus:rounded focus:bg-white focus:px-4 focus:py-2 focus:text-teal-dark focus:shadow-lg"
        >
          Skip to main content
        </a>
        <Header />
        <main id="main-content" className="flex-1">
          {children}
        </main>
        <Footer />
      </body>
    </html>
  );
}
