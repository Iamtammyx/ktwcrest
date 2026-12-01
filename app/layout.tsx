import type { Metadata, Viewport } from "next";
import { Manrope, Poppins, Source_Sans_3 } from "next/font/google";
import "./globals.css";
import { SiteHeader, UtilityBar } from "@/components/layout/SiteHeader";
import { SiteFooter } from "@/components/layout/SiteFooter";
import { ChatWidget } from "@/components/ui/ChatWidget";
import { MotionObserver } from "@/components/motion/MotionObserver";
import { site } from "@/lib/content";
import { photos } from "@/lib/photos";
import { themeInitScript } from "@/lib/theme";
import { SITE_URL, isProductionSite, siteJsonLd } from "@/lib/seo";
import { JsonLd } from "@/components/ui/JsonLd";

// Headings: Manrope — geometric-humanist, confident without being loud.
const heading = Manrope({
  variable: "--font-heading",
  subsets: ["latin"],
  display: "swap",
});

// Body: Source Sans 3 — highly legible at reading sizes.
const body = Source_Sans_3({
  variable: "--font-body",
  subsets: ["latin"],
  display: "swap",
});

// Logo wordmark only.
const poppins = Poppins({
  variable: "--font-poppins",
  subsets: ["latin"],
  weight: ["600"],
  display: "swap",
});

export const metadata: Metadata = {
  metadataBase: new URL(SITE_URL),
  title: {
    default: `Technology Consulting in Johannesburg | ${site.name}`,
    template: `%s | ${site.name}`,
  },
  description: site.intro,
  applicationName: site.name,
  category: "technology",
  // Preview deployments stay out of search results (see also app/robots.ts).
  robots: isProductionSite
    ? { index: true, follow: true }
    : { index: false, follow: false },
  openGraph: {
    type: "website",
    siteName: site.name,
    locale: "en_ZA",
    title: `${site.name} — ${site.tagline}`,
    description: site.intro,
    images: [
      {
        url: photos.team.src.src,
        width: photos.team.src.width,
        height: photos.team.src.height,
        alt: photos.team.alt,
      },
    ],
  },
  twitter: { card: "summary_large_image" },
  icons: {
    // Theme-aware crest: navy mark on light tabs, light mark on dark tabs,
    // with favicon.ico as a universal fallback.
    icon: [
      {
        url: "/favicon-light.png",
        type: "image/png",
        media: "(prefers-color-scheme: light)",
      },
      {
        url: "/favicon-dark.png",
        type: "image/png",
        media: "(prefers-color-scheme: dark)",
      },
      { url: "/favicon.ico", sizes: "any" },
    ],
    apple: "/apple-icon.png",
  },
};

export const viewport: Viewport = {
  themeColor: [
    { media: "(prefers-color-scheme: light)", color: "#ffffff" },
    { media: "(prefers-color-scheme: dark)", color: "#131c23" },
  ],
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html
      lang="en-ZA"
      data-theme="light"
      // The head script sets the visitor's theme before React hydrates.
      suppressHydrationWarning
      className={`${heading.variable} ${body.variable} ${poppins.variable}`}
    >
      <head>
        <script dangerouslySetInnerHTML={{ __html: themeInitScript }} />
      </head>
      <body className="flex min-h-screen flex-col">
        <JsonLd data={siteJsonLd} />
        <a
          href="#main"
          className="sr-only z-[80] rounded-[3px] bg-navy-900 px-4 py-2 font-display text-sm font-semibold text-white focus:not-sr-only focus:fixed focus:left-4 focus:top-4"
        >
          Skip to content
        </a>
        <UtilityBar />
        <SiteHeader />
        <main id="main" className="flex-1">
          {children}
        </main>
        <SiteFooter />
        {/* FAQ assistant with WhatsApp hand-off. */}
        <ChatWidget />
        {/* Scroll reveals, parallax and scroll-drawn lines. */}
        <MotionObserver />
      </body>
    </html>
  );
}
