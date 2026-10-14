import type { Metadata, Viewport } from "next";
import { Fira_Sans, Fira_Sans_Condensed } from "next/font/google";
import { SiteFooter } from "@/components/layout/SiteFooter";
import { SiteHeader } from "@/components/layout/SiteHeader";
import { Interactions } from "@/components/motion/Interactions";
import { ScrollEffects } from "@/components/motion/ScrollEffects";
import { SmoothScroll } from "@/components/motion/SmoothScroll";
import { NewsletterPopup } from "@/components/newsletter/NewsletterPopup";
import { site } from "@/lib/site";
import "./globals.css";

// The original spaciousyoga.com typefaces: Fira Sans for everything, Fira Sans Condensed
// for navigation. Latin subset keeps the payload small on slow mobile connections.
const fira = Fira_Sans({
  subsets: ["latin"],
  weight: ["300", "400", "500", "600"],
  style: ["normal", "italic"],
  variable: "--font-fira",
  display: "swap",
});

const firaCondensed = Fira_Sans_Condensed({
  subsets: ["latin"],
  weight: ["400", "500", "600"],
  variable: "--font-fira-condensed",
  display: "swap",
});

export const metadata: Metadata = {
  metadataBase: new URL(site.url),
  title: {
    default: `${site.name} | Mysore style Ashtanga in Ubud, Bali`,
    template: `%s | ${site.name}`,
  },
  description: site.description,
  applicationName: site.name,
  authors: [{ name: "Iain Grysak" }],
  openGraph: {
    type: "website",
    siteName: site.name,
    locale: "en",
    images: [{ url: "/images/wp/2015/02/home-3.jpg", width: 1800, height: 860, alt: "Clouds filling a valley below a volcano at dawn" }],
  },
  twitter: { card: "summary_large_image" },
  alternates: {
    types: { "application/rss+xml": [{ url: "/feed", title: `${site.name} – Writing` }] },
  },
};

export const viewport: Viewport = {
  themeColor: "#fafaf7",
};

const organizationJsonLd = {
  "@context": "https://schema.org",
  "@type": "Organization",
  name: site.name,
  url: site.url,
  logo: `${site.url}/images/wp/2020/05/spaciousyoga-logo-04@2.png`,
  email: site.email,
  founder: { "@type": "Person", name: "Iain Grysak" },
  foundingDate: "2013",
  sameAs: site.social.map((s) => s.href),
};

export default function RootLayout({ children }: Readonly<{ children: React.ReactNode }>) {
  return (
    <html lang="en" className={`${fira.variable} ${firaCondensed.variable}`}>
      <body className="flex min-h-dvh flex-col">
        <a
          href="#main"
          className="sr-only z-[60] bg-ink px-4 py-3 font-medium text-canvas focus:not-sr-only focus:fixed focus:top-3 focus:left-3"
        >
          Skip to content
        </a>
        <SiteHeader />
        <main id="main" tabIndex={-1} className="flex-1 pt-[var(--header-h)] outline-none">
          {children}
        </main>
        <SiteFooter />
        <SmoothScroll />
        <ScrollEffects />
        <Interactions />
        <NewsletterPopup />
        <script
          type="application/ld+json"
          // Static, trusted object built above.
          dangerouslySetInnerHTML={{ __html: JSON.stringify(organizationJsonLd) }}
        />
      </body>
    </html>
  );
}
