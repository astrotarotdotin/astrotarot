import type { Metadata, Viewport } from "next";
import { Analytics } from "@vercel/analytics/react";
import "./globals.css";
import ConditionalChrome from "@/components/layout/ConditionalChrome";
import MagicLayer from "@/components/layout/MagicLayer";
import AnnouncementBanner from "@/components/layout/AnnouncementBanner";

const BASE_URL = "https://astrotarot.in";

export const metadata: Metadata = {
  // ── Basic ───────────────────────────────────────────────────
  title: {
    default: "AstroTarot | Tarot Readings & Spiritual Guidance",
    // Every page already writes its full title (including "AstroTarot"),
    // so the template passes it through unchanged. Adding the brand here too
    // would show it twice, for example "Contact | AstroTarot | AstroTarot".
    template: "%s",
  },
  description:
    "Book a live 1:1 tarot reading with Ishita Nag. Explore a free AI-powered reading, join a tarot workshop, or shop curated crystal tools. Clarity, healing, and guidance, on your terms.",

  // ── Open Graph (WhatsApp / Facebook / LinkedIn previews) ────
  openGraph: {
    type: "website",
    url: BASE_URL,
    siteName: "AstroTarot",
    title: "AstroTarot | Tarot Readings & Spiritual Guidance",
    description:
      "Book a live 1:1 tarot reading with Ishita Nag. Free AI-powered readings, workshops, and curated crystal tools.",
    // Uses the desktop banner image as the OG image.
    // Replace this URL with Ishita's actual banner once it's uploaded to Cloudinary.
    images: [
      {
        url: `${BASE_URL}/og-image.jpg`,
        width: 1200,
        height: 630,
        alt: "AstroTarot | Tarot Readings & Spiritual Guidance by Ishita Nag",
      },
    ],
  },

  // ── Twitter / X card ────────────────────────────────────────
  twitter: {
    card: "summary_large_image",
    title: "AstroTarot | Tarot Readings & Spiritual Guidance",
    description:
      "Book a live 1:1 tarot reading with Ishita Nag. Free AI-powered readings, workshops, and curated crystal tools.",
    images: [`${BASE_URL}/og-image.jpg`],
  },

  // ── Indexing ─────────────────────────────────────────────────
  robots: {
    index: true,
    follow: true,
    googleBot: { index: true, follow: true },
  },

  // ── Canonical ────────────────────────────────────────────────
  alternates: {
    canonical: BASE_URL,
  },

  // ── Icons — served from /public/ ─────────────────────────────
  icons: {
    icon: [
      { url: "/favicon.ico",              sizes: "any"     },
      { url: "/icon-32.png",  type: "image/png", sizes: "32x32"   },
      { url: "/icon-192.png", type: "image/png", sizes: "192x192" },
    ],
    apple: [
      { url: "/apple-touch-icon.png", sizes: "180x180" },
    ],
    shortcut: "/favicon.ico",
  },

  // ── PWA manifest ─────────────────────────────────────────────
  manifest: "/manifest.json",
};

export const viewport: Viewport = {
  width: "device-width",
  initialScale: 1,
  themeColor: "#1e1636",
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en">
      <head>
        <link
          href="https://fonts.googleapis.com/css2?family=Cinzel+Decorative:wght@400;700&family=Cormorant+Garamond:ital,wght@0,300;0,400;0,500;1,300;1,400;1,500&family=Raleway:wght@300;400;500&display=swap"
          rel="stylesheet"
        />
      </head>
      <body>
        <MagicLayer />
        {/* Announcement banner — shown above nav when admin enables it */}
        <AnnouncementBanner />
        <ConditionalChrome>{children}</ConditionalChrome>
        {/* Vercel Analytics — cookieless, no consent banner needed */}
        <Analytics />
      </body>
    </html>
  );
}
