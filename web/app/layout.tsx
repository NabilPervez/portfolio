import type { Metadata, Viewport } from "next";
import localFont from "next/font/local";
import { Anton, JetBrains_Mono } from "next/font/google";
import "./globals.css";
import { Navbar } from "@/components/Navbar";
import { Footer } from "@/components/Footer";

// Quiet Precision: one family, three weights with fixed jobs (600 display, 500 UI, 400 prose).
// Self-hosted (no third-party calls on load).
const outfit = localFont({
  variable: "--font-outfit",
  display: "swap",
  src: [
    { path: "./fonts/outfit-latin-400-normal.woff2", weight: "400" },
    { path: "./fonts/outfit-latin-500-normal.woff2", weight: "500" },
    { path: "./fonts/outfit-latin-600-normal.woff2", weight: "600" },
  ],
});

// Editorial system: Anton display + JetBrains Mono labels (self-hosted by next/font at build),
// Outfit body (local). No third-party font calls.
const anton = Anton({ variable: "--font-anton", subsets: ["latin"], weight: "400", display: "swap" });
const mono = JetBrains_Mono({ variable: "--font-mono", subsets: ["latin"], weight: ["400", "500"], display: "swap" });

// --- SEO CONFIGURATION ---
const siteUrl = "https://nabilpervez.com";
const siteName = "Nabil Pervez";
const contactEmail = "nabilpervezgg@gmail.com";
const defaultTitle = "Nabil Pervez | Product Manager, Former Agency CTO, AI Lead";
const defaultDescription = "Product manager and scrum master in Dallas–Fort Worth. Co-founder, co-owner and CTO of AOE Creative for Riot Games, LEGO, Coca-Cola and Activision Blizzard. Now building AI workflows that make busywork disappear.";
const ogImage = `${siteUrl}/images/og.jpg`; // 1200x630
const headshot = `${siteUrl}/images/nabil-headshot.jpg`;

export const metadata: Metadata = {
  metadataBase: new URL(siteUrl),
  title: {
    default: defaultTitle,
    template: `%s | ${siteName}`,
  },
  description: defaultDescription,
  keywords: [
    "Nabil Pervez", "Product Manager", "Scrum Master", "AI Product Manager", "AI automation", "AI workflow design",
    "Enterprise AI adoption", "Gradial", "Adobe Experience Manager", "MarTech",
    "AOE Creative", "Agency CTO", "Esports agency", "Gaming marketing", "Keynote speaker AI", "Dallas product manager", "DFW product manager"
  ],
  authors: [{ name: "Nabil Pervez", url: siteUrl }],
  creator: "Nabil Pervez",
  publisher: "Nabil Pervez",
  robots: {
    index: true,
    follow: true,
    googleBot: {
      index: true,
      follow: true,
      'max-video-preview': -1,
      'max-image-preview': 'large',
      'max-snippet': -1,
    },
  },
  icons: { icon: '/n-logo.png', apple: '/n-logo.png' },
  openGraph: {
    type: "website",
    locale: "en_US",
    url: siteUrl,
    title: defaultTitle,
    description: defaultDescription,
    siteName: siteName,
    images: [
      {
        url: ogImage,
        width: 1200,
        height: 630,
        alt: "Nabil Pervez, product manager and former agency CTO",
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title: defaultTitle,
    description: defaultDescription,
    images: [ogImage],
  },
  alternates: {
    canonical: siteUrl,
  },
};

export const viewport: Viewport = {
  width: "device-width",
  initialScale: 1,
  viewportFit: "cover",
  themeColor: "#111111",
};

// --- STRUCTURED DATA (JSON-LD) ---
const personJsonLd = {
  "@context": "https://schema.org",
  "@type": "Person",
  "@id": `${siteUrl}/#person`,
  name: siteName,
  url: siteUrl,
  image: headshot,
  jobTitle: "Product Manager & AI Lead",
  worksFor: {
    "@type": "Organization",
    name: "Nabil Pervez Consulting",
    url: "https://nabilpervezconsulting.com/",
  },
  address: { "@type": "PostalAddress", addressLocality: "Dallas–Fort Worth", addressRegion: "TX", addressCountry: "US" },
  alumniOf: { "@type": "Organization", name: "AOE Creative" },
  hasOccupation: { "@type": "Occupation", name: "Product Manager", occupationLocation: { "@type": "City", name: "Dallas" } },
  knowsAbout: ["Product management", "Scrum", "Enterprise AI adoption", "AI workflow automation", "Adobe Experience Manager", "Gradial", "MarTech", "Esports marketing", "Brand strategy"],
  sameAs: [
    "https://www.linkedin.com/in/perveznabil/",
    "https://nabilpervezconsulting.com/",
    "https://www.behance.net/aoecreative",
    "https://github.com/NabilPervez",
    "https://play.google.com/store/apps/dev?id=7829300357127754405",
  ],
  description: defaultDescription,
  email: contactEmail,
};

const websiteJsonLd = {
  "@context": "https://schema.org",
  "@type": "WebSite",
  "@id": `${siteUrl}/#website`,
  name: siteName,
  url: siteUrl,
  inLanguage: "en",
  publisher: { "@id": `${siteUrl}/#person` },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" className={`${outfit.variable} ${anton.variable} ${mono.variable}`}>
      <head>
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{
            __html: JSON.stringify([personJsonLd, websiteJsonLd]),
          }}
        />
        {/* Google tag (gtag.js) */}
        <script async src="https://www.googletagmanager.com/gtag/js?id=G-EMBSNPSZCT"></script>
        <script
          dangerouslySetInnerHTML={{
            __html: `
              window.dataLayer = window.dataLayer || [];
              function gtag(){dataLayer.push(arguments);}
              gtag('js', new Date());
              gtag('config', 'G-EMBSNPSZCT');
            `,
          }}
        />
      </head>
      <body className={`${outfit.variable} ${anton.variable} ${mono.variable} antialiased font-sans bg-background text-foreground overflow-x-hidden selection:bg-g2 selection:text-foreground`}>
        <Navbar />
        <main className="min-h-screen">
          {children}
        </main>
        <Footer />
      </body>
    </html>
  );
}
