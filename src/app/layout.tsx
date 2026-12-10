import type { Metadata, Viewport } from "next";
import { site, absoluteUrl } from "@/lib/site";
import KitScripts from "@/components/KitScripts";
import JsonLd from "@/components/JsonLd";
import { organizationSchema, websiteSchema } from "@/lib/schema";

export const metadata: Metadata = {
  metadataBase: new URL(site.url),
  title: {
    default: `${site.name}: Photo and film studio in Hanmakonda, Warangal`,
    template: `%s`,
  },
  description: site.description,
  applicationName: site.name,
  alternates: { canonical: "/" },
  openGraph: {
    type: "website",
    siteName: site.name,
    locale: "en_IN",
    url: absoluteUrl("/"),
    title: `${site.name}: Photo and film studio in Hanmakonda, Warangal`,
    description: site.description,
    images: [{ url: "/media/hero-wide.webp", width: 1280, height: 684, alt: "A bride and groom at their wedding ritual, filmed by Cinecraft Media" }],
  },
  twitter: { card: "summary_large_image" },
  icons: { icon: [{ url: "/icon.svg", type: "image/svg+xml" }, { url: "/icon-192.png", sizes: "192x192", type: "image/png" }], apple: "/apple-icon.png" },
  formatDetection: { telephone: false },
  other: {
    "site-kind": "other",
    "page-type": "service",
    "geo.region": "IN-TG",
    "geo.placename": "Hanmakonda, Warangal",
  },
};

export const viewport: Viewport = {
  width: "device-width",
  initialScale: 1,
  viewportFit: "cover",
  themeColor: "#0b0b0b",
};

// The brand's own colours from its original logo: the logo's black ground, white, and its red
// (#e80206; buttons a shade deeper so white words on them stay readable). One light band (the
// page's inverse ground) breaks the dark. Outfit, heavier for headings, is the geometric face
// closest to the logo's lettering.
const tokens = `:root {
  --p-bg: #0b0b0b; --p-surface: #171717; --p-ink: #f5f4f2; --p-muted: #b0aeaa;
  --p-accent: #e80206; --p-accent-ink: #ffffff; --p-action: #d00a0e; --p-action-ink: #ffffff;
  --p-inv-bg: #f5f4f2; --p-inv-surface: #e9e7e3; --p-inv-ink: #0b0b0b; --p-inv-muted: #4f4c48;
  --p-inv-accent: #c8090d; --p-inv-accent-ink: #ffffff; --p-inv-action: #0b0b0b; --p-inv-action-ink: #ffffff;
  --font-display: "Outfit", system-ui, sans-serif;
  --font-text: "Outfit", system-ui, sans-serif;
  --display-weight: 600;
  --display-tracking: -0.035em;
  --display-tracking-xl: -0.045em;
}`;

// Before the first paint: the hero's words wait for the motion layer (with a 700ms fallback),
// and the moments' guard.
const boot =
  "document.documentElement.classList.add('m-enter','mo-js');" +
  "setTimeout(function(){document.documentElement.classList.add('m-enter-done')},700);" +
  "setTimeout(function(){document.documentElement.classList.add('mo-safe')},2500);";

export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    <html lang="en" data-type="service" data-radius="soft" data-buttons="pill" data-motion="" suppressHydrationWarning>
      <head>
        <link rel="preconnect" href="https://fonts.googleapis.com" />
        <link rel="preconnect" href="https://fonts.gstatic.com" crossOrigin="" />
        {/* eslint-disable-next-line @next/next/no-page-custom-font */}
        <link href="https://fonts.googleapis.com/css2?family=Outfit:wght@400..800&display=swap" rel="stylesheet" />
        <link rel="stylesheet" href="/assets/system.css" />
        <link rel="stylesheet" href="/assets/ui/cards.css" />
        <link rel="stylesheet" href="/assets/motion/motion.css" />
        <link rel="stylesheet" href="/assets/layout/layout.css" />
        <link rel="stylesheet" href="/assets/icons/icon.css" />
        <style dangerouslySetInnerHTML={{ __html: tokens }} />
        <link rel="stylesheet" href="/assets/site.css?v=3" />
        <link rel="stylesheet" href="/assets/simple.css?v=3" />
        <script dangerouslySetInnerHTML={{ __html: boot }} />
        <link rel="modulepreload" href="/assets/moments/moments.js" />
        <link rel="modulepreload" href="/assets/moments/lib.js" />
      </head>
      <body suppressHydrationWarning>
        {children}
        <JsonLd data={[organizationSchema(), websiteSchema()]} />
        <KitScripts />
      </body>
    </html>
  );
}
