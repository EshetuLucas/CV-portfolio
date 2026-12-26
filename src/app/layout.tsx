import type { Metadata, Viewport } from "next";
import { Inter, JetBrains_Mono } from "next/font/google";
import "./globals.css";

// ─── Fonts ────────────────────────────────────────────────────────────────────
const inter = Inter({
  subsets: ["latin"],
  variable: "--font-inter",
  display: "swap",
});

const mono = JetBrains_Mono({
  subsets: ["latin"],
  variable: "--font-mono",
  display: "swap",
});

// ─── SEO Metadata ─────────────────────────────────────────────────────────────
export const metadata: Metadata = {
  metadataBase: new URL("https://eshetulucas.netlify.app"),
  title: "Eshetu Lukas · Senior Mobile Engineer",
  description:
    "Senior Mobile Engineer with 7+ years of experience building high-quality iOS, Android, and Flutter applications. Available for remote opportunities worldwide.",
  keywords: [
    "Flutter",
    "Dart",
    "Mobile Engineer",
    "iOS",
    "Android",
    "React Native",
    "Firebase",
    "Remote",
    "Senior Engineer",
    "Eshetu Lukas",
  ],
  authors: [{ name: "Eshetu Lukas" }],
  creator: "Eshetu Lukas",
  openGraph: {
    type: "website",
    locale: "en_US",
    url: "https://eshetulucas.netlify.app",
    siteName: "Eshetu Lukas Portfolio",
    title: "Eshetu Lukas · Senior Mobile Engineer",
    description:
      "Senior Mobile Engineer with 7+ years crafting premium iOS, Android & Flutter apps. Expert in Flutter/Dart, Firebase, and cloud architecture.",
    images: [
      {
        url: "/og-image.png",
        width: 1200,
        height: 630,
        alt: "Eshetu Lukas — Senior Mobile Engineer",
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title: "Eshetu Lukas · Senior Mobile Engineer",
    description:
      "Senior Mobile Engineer · Flutter · iOS · Android · 7+ years experience",
    images: ["/og-image.png"],
  },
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
};

export const viewport: Viewport = {
  themeColor: "#050508",
  colorScheme: "dark",
  width: "device-width",
  initialScale: 1,
};

// ─── Root Layout ──────────────────────────────────────────────────────────────
export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="en" className={`${inter.variable} ${mono.variable}`}>
      <head>
        {/* Preconnect for performance */}
        <link rel="preconnect" href="https://fonts.googleapis.com" />
        <link
          rel="preconnect"
          href="https://fonts.gstatic.com"
          crossOrigin="anonymous"
        />
        {/* Structured data */}
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{
            __html: JSON.stringify({
              "@context": "https://schema.org",
              "@type": "Person",
              name: "Eshetu Lukas",
              jobTitle: "Senior Mobile Engineer",
              description:
                "Senior Mobile Engineer specializing in Flutter, iOS, and Android development with 7+ years of experience.",
              url: "https://eshetulucas.netlify.app",
              sameAs: ["https://linkedin.com/in/eshetu-lukas-83a677192"],
              knowsAbout: [
                "Flutter",
                "Dart",
                "iOS",
                "Android",
                "Firebase",
                "Mobile Development",
              ],
            }),
          }}
        />
      </head>
      <body className="noise">{children}</body>
    </html>
  );
}
