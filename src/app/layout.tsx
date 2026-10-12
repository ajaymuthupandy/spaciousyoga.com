import type { Metadata, Viewport } from "next";
import { Hanken_Grotesk, Newsreader } from "next/font/google";
import { SiteFooter } from "@/components/layout/SiteFooter";
import { SiteHeader } from "@/components/layout/SiteHeader";
import { site } from "@/lib/site";
import "./globals.css";

// Latin subset only: the few latin-ext glyphs in the essays (e.g. ā, ṣ) fall back to Georgia,
// which keeps the font payload small on slow mobile connections.
const newsreader = Newsreader({
  subsets: ["latin"],
  style: ["normal", "italic"],
  variable: "--font-newsreader",
  display: "swap",
});

const hanken = Hanken_Grotesk({
  subsets: ["latin"],
  variable: "--font-hanken",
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
  themeColor: "#f4efe6",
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
    <html lang="en" className={`${newsreader.variable} ${hanken.variable}`}>
      <body className="flex min-h-dvh flex-col">
        <a
          href="#main"
          className="sr-only z-50 bg-forest px-4 py-3 font-semibold text-on-forest focus:not-sr-only focus:fixed focus:top-3 focus:left-3"
        >
          Skip to content
        </a>
        <SiteHeader />
        <main id="main" tabIndex={-1} className="flex-1 outline-none">
          {children}
        </main>
        <SiteFooter />
        <script
          type="application/ld+json"
          // Static, trusted object built above.
          dangerouslySetInnerHTML={{ __html: JSON.stringify(organizationJsonLd) }}
        />
      </body>
    </html>
  );
}
