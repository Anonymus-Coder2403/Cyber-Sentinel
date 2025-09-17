import type React from "react";
import type { Metadata, Viewport } from "next";
import { Inter } from "next/font/google";
import { Analytics } from "@vercel/analytics/next";
import { SpeedInsights } from "@vercel/speed-insights/next";
import { Suspense } from "react";
import "./globals.css";

// Fonts
const inter = Inter({
  subsets: ["latin"],
  variable: "--font-inter",
  display: "swap",
  preload: true,
  fallback: ["system-ui", "-apple-system", "BlinkMacSystemFont", "Segoe UI", "sans-serif"],
});

// Viewport (kept)
export const viewport: Viewport = {
  width: "device-width",
  initialScale: 1,
  maximumScale: 5,
  userScalable: true,
  themeColor: [
    { media: "(prefers-color-scheme: light)", color: "#ffffff" },
    { media: "(prefers-color-scheme: dark)", color: "#0B0F14" },
  ],
};

// Metadata (unchanged content, but manifest path updated to .webmanifest)
export const metadata: Metadata = {
  title: {
    default: "AI Scam Shield - Real-time Protection for Calls, SMS & WhatsApp",
    template: "%s | AI Scam Shield",
  },
  description:
    "Real-time RAG-powered LLM protection against fraud, threat, and scam calls. Detects scams instantly with explainable alerts and safe actions. Protect yourself from digital threats with advanced AI technology.",
  keywords: [
    "scam protection",
    "AI fraud detection",
    "call security",
    "SMS protection",
    "WhatsApp security",
    "cyber security",
    "fraud prevention",
    "real-time protection",
    "digital safety",
    "anti-scam app",
    "phone security",
    "message safety",
  ],
  authors: [{ name: "Team Jugaar_Dev", url: "https://scamshield.app" }],
  creator: "Team Jugaar_Dev",
  publisher: "Team Jugaar_Dev",
  applicationName: "AI Scam Shield",
  referrer: "origin-when-cross-origin",
  generator: "Next.js",
  alternates: {
    canonical: "https://scamshield.app",
    languages: {
      "en-US": "https://scamshield.app",
      "en-GB": "https://uk.scamshield.app",
      "hi-IN": "https://in.scamshield.app",
    },
  },
  openGraph: {
    title: "AI Scam Shield - Real-time Protection for Calls, SMS & WhatsApp",
    description:
      "Real-time RAG-powered LLM protection against fraud, threat, and scam calls. Advanced AI technology to keep you safe.",
    url: "https://scamshield.app",
    siteName: "AI Scam Shield",
    images: [
      { url: "/og-image.png", width: 1200, height: 630, alt: "AI Scam Shield - Real-time Protection", type: "image/png" },
      { url: "/og-image-square.png", width: 800, height: 800, alt: "AI Scam Shield Logo", type: "image/png" },
    ],
    locale: "en_US",
    type: "website",
    countryName: "India",
  },
  twitter: {
    card: "summary_large_image",
    title: "AI Scam Shield - Real-time Protection",
    description: "Real-time RAG-powered LLM protection against fraud, threat, and scam calls. Stay safe with AI.",
    site: "@ScamShieldApp",
    creator: "@JugaarDev",
    images: { url: "/og-image.png", alt: "AI Scam Shield - Real-time Protection" },
  },
  robots: {
    index: true,
    follow: true,
    nocache: false,
    googleBot: {
      index: true,
      follow: true,
      noimageindex: false,
      "max-video-preview": -1,
      "max-image-preview": "large",
      "max-snippet": -1,
    },
  },
  verification: {
    google: "your-google-verification-code",
    yandex: "your-yandex-verification-code",
    yahoo: "your-yahoo-verification-code",
    other: { me: ["your-email@example.com", "https://scamshield.app"] },
  },
  appleWebApp: {
    capable: true,
    title: "AI Scam Shield",
    statusBarStyle: "black-translucent",
  },
  formatDetection: { telephone: false, email: false, address: false },
  icons: {
    icon: [
      { url: "/favicon.ico" },
      { url: "/favicon-16x16.png", sizes: "16x16", type: "image/png" },
      { url: "/favicon-32x32.png", sizes: "32x32", type: "image/png" },
      { url: "/icons/icon-192.png", sizes: "192x192", type: "image/png" },
      { url: "/icons/icon-512.png", sizes: "512x512", type: "image/png" },
    ],
    apple: [
      { url: "/icons/icon-192.png" },
      { url: "/apple-touch-icon-120x120.png", sizes: "120x120" },
      { url: "/apple-touch-icon-180x180.png", sizes: "180x180" },
    ],
    other: [{ rel: "mask-icon", url: "/safari-pinned-tab.svg", color: "#0B0F14" }],
  },
  // IMPORTANT: use .webmanifest to match the PWA file you created
  manifest: "/manifest.webmanifest",
  category: "technology",
};

// Loading fallback (kept)
function LoadingFallback() {
  return (
    <div className="flex min-h-screen items-center justify-center bg-[#0B0F14]">
      <div className="relative">
        <div className="h-12 w-12 animate-spin rounded-full border-b-2 border-t-2 border-blue-500"></div>
        <div className="absolute inset-0 h-12 w-12 animate-spin rounded-full border-l-2 border-r-2 border-blue-300 [animation-direction:reverse]"></div>
      </div>
    </div>
  );
}

export default function RootLayout({ children }: Readonly<{ children: React.ReactNode }>) {
  return (
    <html lang="en" className={inter.variable} suppressHydrationWarning>
      <head>
        {/* PWA essentials */}
        <link rel="manifest" href="/manifest.webmanifest" />
        <meta name="theme-color" content="#0B0F14" />
        <link rel="apple-touch-icon" href="/icons/icon-192.png" />

        {/* Preconnects */}
        <link rel="preconnect" href="https://fonts.googleapis.com" />
        <link rel="preconnect" href="https://fonts.gstatic.com" crossOrigin="anonymous" />
        <link rel="dns-prefetch" href="https://vitals.vercel-insights.com" />

        {/* Security/meta helpers */}
        <meta httpEquiv="X-UA-Compatible" content="IE=edge" />
        <meta name="format-detection" content="telephone=no" />
        <meta name="mobile-web-app-capable" content="yes" />

        {/* Structured Data */}
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{
            __html: JSON.stringify({
              "@context": "https://schema.org",
              "@graph": [
                {
                  "@type": "WebSite",
                  "@id": "https://scamshield.app/#website",
                  url: "https://scamshield.app",
                  name: "AI Scam Shield",
                  description: "Real-time RAG-powered LLM protection against fraud, threat, and scam calls",
                  publisher: { "@type": "Organization", name: "Team Jugaar_Dev", url: "https://scamshield.app" },
                  potentialAction: [
                    {
                      "@type": "SearchAction",
                      target: { "@type": "EntryPoint", urlTemplate: "https://scamshield.app/search?q={search_term_string}" },
                      "query-input": "required name=search_term_string",
                    },
                  ],
                },
                {
                  "@type": "SoftwareApplication",
                  "@id": "https://scamshield.app/#app",
                  name: "AI Scam Shield",
                  applicationCategory: "SecurityApplication",
                  operatingSystem: "Android, iOS",
                  description: "Real-time RAG-powered LLM protection against fraud, threat, and scam calls",
                  url: "https://scamshield.app",
                  offers: { "@type": "Offer", price: "0", priceCurrency: "USD" },
                  aggregateRating: { "@type": "AggregateRating", ratingValue: "4.8", reviewCount: "1250" },
                  author: { "@type": "Organization", name: "Team Jugaar_Dev", url: "https://scamshield.app" },
                },
              ],
            }),
          }}
        />
      </head>

      <body
        className={`
          min-h-screen bg-[#0B0F14] font-sans antialiased text-white
          selection:bg-blue-500/20 selection:text-blue-200
        `}
      >
        {/* Skip link */}
        <a
          href="#main-content"
          className="sr-only z-50 rounded-md bg-blue-600 px-4 py-2 text-white focus:not-sr-only focus:absolute focus:left-4 focus:top-4"
        >
          Skip to main content
        </a>

        <Suspense fallback={<LoadingFallback />}>
          <main id="main-content">{children}</main>
        </Suspense>

        <Analytics />
        <SpeedInsights />

        <noscript>
          <div className="fixed inset-0 flex items-center justify-center bg-[#0B0F14] p-4 text-white">
            <div className="text-center">
              <h1 className="mb-4 text-2xl font-bold">JavaScript Required</h1>
              <p>Please enable JavaScript to use AI Scam Shield.</p>
            </div>
          </div>
        </noscript>

        {/* PWA service worker registration */}
        <script
          dangerouslySetInnerHTML={{
            __html: `
if ('serviceWorker' in navigator) {
  window.addEventListener('load', () => {
    navigator.serviceWorker.register('/sw.js').catch(console.error);
  });
}
          `,
          }}
        />
      </body>
    </html>
  );
}
