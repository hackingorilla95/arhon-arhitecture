import type { Metadata, Viewport } from "next";
import { Instrument_Serif, JetBrains_Mono } from "next/font/google";
import localFont from "next/font/local";
import "./globals.css";
import { CookieBanner } from "@/components/layout/cookie-banner";
import { Footer } from "@/components/layout/footer";
import { Header } from "@/components/layout/header";
import { StickyBar } from "@/components/layout/sticky-bar";
import { DraftFx } from "@/components/motion/draft-fx";
import { PageSheet } from "@/components/motion/page-sheet";
import { SmoothScroll } from "@/components/motion/smooth-scroll";
import { JsonLd } from "@/components/seo/json-ld";
import { businessLd, websiteLd } from "@/lib/seo";
import { site } from "@/lib/site";

/* Display + body: Archivo with its width axis (62–125) so headlines can condense/expand. */
/*
 * Self-hosted Romanian subset (176 KB from Google's latin + latin-ext files → 54 KB):
 * wght limited to 400–600 (the only weights used), wdth kept whole (62–125).
 * archivo-latin: Latin-1 + dashes, quotes, ellipsis, €. archivo-ro: Ă ă Ș ș Ț ț (+ cedilla Ş ş Ţ ţ).
 * Browsers fall through the font-family stack per glyph, so the two faces act as one.
 * Rebuild commands: README, "Fontul Archivo (subset)".
 */
const archivo = localFont({
  src: "./fonts/archivo-latin.woff2",
  variable: "--font-archivo",
  weight: "400 600",
  style: "normal",
  display: "swap",
  declarations: [{ prop: "font-stretch", value: "62% 125%" }],
  adjustFontFallback: false,
});
const archivoRo = localFont({
  src: "./fonts/archivo-ro.woff2",
  variable: "--font-archivo-ro",
  weight: "400 600",
  style: "normal",
  display: "swap",
  declarations: [{ prop: "font-stretch", value: "62% 125%" }],
  adjustFontFallback: false,
});
/* Metric-matched fallback ("Archivo Fallback", in globals.css) uses the values next/font/google computed for the full font. */
/* Accent: one emotional word per heading, italic. */
const instrument = Instrument_Serif({ variable: "--font-instrument", subsets: ["latin", "latin-ext"], weight: "400", style: ["italic"], display: "swap", preload: false });
/* Technical: dimensions, phases, prices, data strips. */
/* Accent and mono faces are not preloaded: only the display face is on the critical path. */
const jetbrains = JetBrains_Mono({ variable: "--font-jetbrains", subsets: ["latin", "latin-ext"], display: "swap", preload: false });

const TITLE = "Arhon Arhitectură — proiectare case, blocuri și hale în București";
const DESCRIPTION =
  "Studio de arhitectură și inginerie din București, din 2019: arhitecți, ingineri structuriști, specialiști în instalații, urbaniști și designeri într-o singură echipă, de la certificatul de urbanism la detaliile de execuție. Case, ansambluri rezidențiale, hale, HoReCa, în România, Germania și Islanda. Prețuri transparente pe m².";

export const viewport: Viewport = {
  themeColor: "#f2efe8",
  width: "device-width",
  initialScale: 1,
  viewportFit: "cover",
};

export const metadata: Metadata = {
  metadataBase: new URL(site.url),
  title: { default: TITLE, template: "%s — Arhon Arhitectură" },
  description: DESCRIPTION,
  applicationName: site.name,
  alternates: { canonical: "/" },
  openGraph: { siteName: site.name, locale: "ro_RO", type: "website", title: TITLE, description: DESCRIPTION, images: [{ url: "/og/default.jpg", width: 1200, height: 630, alt: "Arhon Arhitectură" }] },
  twitter: { card: "summary_large_image" },
  formatDetection: { telephone: true },
  robots: { index: true, follow: true },
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="ro" className={`${archivo.variable} ${archivoRo.variable} ${instrument.variable} ${jetbrains.variable}`} suppressHydrationWarning>
      <head>
        {/* Hide intro headlines and show the sheet before first paint only when motion will run. */}
        <script
          dangerouslySetInnerHTML={{
            __html: "if(!matchMedia('(prefers-reduced-motion: reduce)').matches)document.documentElement.classList.add('js-motion');try{if(localStorage.getItem('arhon-consent-v1'))document.documentElement.classList.add('has-consent')}catch(e){}",
          }}
        />
        <JsonLd data={businessLd()} />
        <JsonLd data={websiteLd()} />
      </head>
      <body className="antialiased">
        <a href="#main" className="label fixed top-2 left-2 z-[90] -translate-y-24 bg-graphite-0 px-4 py-3 text-paper focus:translate-y-0">
          Sari la conținut
        </a>
        {/* First in the document so it paints with the first chunk (it is fixed; order is invisible). */}
        <CookieBanner />
        <SmoothScroll>
          <Header />
          <main id="main">{children}</main>
          <Footer />
          <StickyBar />
          <DraftFx />
          <PageSheet />
        </SmoothScroll>
        <div className="grain" aria-hidden="true" />
      </body>
    </html>
  );
}
