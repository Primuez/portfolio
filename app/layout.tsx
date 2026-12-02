import type { Metadata, Viewport } from 'next';
import { Space_Mono, Syne } from 'next/font/google';
import './globals.css';

const spaceMono = Space_Mono({
  weight: ['400', '700'],
  subsets: ['latin'],
  variable: '--font-space-mono',
});

const syne = Syne({
  subsets: ['latin'],
  variable: '--font-syne',
});

export const metadata: Metadata = {
  metadataBase: new URL('https://primuez.in'),
  title: 'Primuez | Rahul Kasturiya — Forward Deployed AI & Full-Stack Systems Engineer',
  description: 'Official portfolio of Primuez (Rahul Kasturiya) — Forward Deployed AI & Full-Stack Systems Engineer (AI generalist), Triple Oracle AI & 7x Linux Foundation certified, and creator of InkTwin and PrimuezSure Advisor.',
  keywords: [
    'Primuez',
    'Rahul Kasturiya',
    'Forward Deployed AI Engineer',
    'Full-Stack AI Systems Engineer',
    'AI Generalist',
    'InkTwin',
    'PrimuezSure Advisor',
    'Autonomous AI Agents',
    'AI SaaS MVP Developer',
    'MCP Server Engineer',
    'Odoo ERP Integration',
    'Cloudflare Workers',
    'Triple Oracle AI Certified'
  ],
  alternates: {
    canonical: 'https://primuez.in',
  },
  robots: {
    index: true,
    follow: true,
    nocache: false,
    googleBot: {
      index: true,
      follow: true,
      noimageindex: false,
      'max-video-preview': -1,
      'max-image-preview': 'large',
      'max-snippet': -1,
    },
  },
  classification: 'Forward Deployed AI & Full-Stack Systems Engineering',
  category: 'technology',
  creator: 'Rahul Kasturiya (Primuez)',
  publisher: 'Primuez',
  authors: [
    { name: 'Primuez', url: 'https://primuez.in' },
    { name: 'Rahul Kasturiya', url: 'https://primuez.in' }
  ],
  other: {
    'msapplication-TileColor': '#0a0a0f',
  },
  openGraph: {
    url: 'https://primuez.in',
    siteName: 'Primuez',
    title: 'Primuez | Rahul Kasturiya — Forward Deployed AI & Full-Stack Systems Engineer',
    description: 'End-to-end AI SaaS products, autonomous agent runtimes, and full-stack systems engineered solo by Rahul Kasturiya (Primuez).',
    images: [
      {
        url: 'https://primuez.in/opengraph-image.png',
        width: 1200,
        height: 630,
        alt: 'Primuez (Rahul Kasturiya) — Forward Deployed AI & Full-Stack Systems Engineer',
      },
    ],
    type: 'website',
    locale: 'en_IN',
  },
  twitter: {
    card: 'summary_large_image',
    site: '@Primuez',
    creator: '@Primuez',
    title: 'Primuez | Rahul Kasturiya — Forward Deployed AI & Full-Stack Systems Engineer',
    description: 'Forward Deployed AI & Full-Stack Systems Engineer shipping live SaaS apps (InkTwin, PrimuezSure) and autonomous agent systems solo.',
    images: ['https://primuez.in/opengraph-image.png'],
  },
  icons: {
    icon: [
      { url: 'https://primuez.in/favicon.ico', sizes: 'any' },
      { url: 'https://primuez.in/favicon-16x16.png', sizes: '16x16', type: 'image/png' },
      { url: 'https://primuez.in/favicon-32x32.png', sizes: '32x32', type: 'image/png' },
      { url: 'https://primuez.in/favicon.svg', type: 'image/svg+xml' },
      { url: 'https://primuez.in/android-chrome-192x192.png', sizes: '192x192', type: 'image/png' },
      { url: 'https://primuez.in/android-chrome-512x512.png', sizes: '512x512', type: 'image/png' },
    ],
    apple: [
      { url: 'https://primuez.in/apple-touch-icon.png', sizes: '180x180', type: 'image/png' },
    ],
  },
  manifest: 'https://primuez.in/site.webmanifest',
};

export const viewport: Viewport = {
  themeColor: '#00f0ff',
};

export default function RootLayout({children}: {children: React.ReactNode}) {
  const jsonLd = {
    "@context": "https://schema.org",
    "@graph": [
      {
        "@type": "Person",
        "@id": "https://primuez.in/#person",
        "name": "Primuez",
        "givenName": "Rahul",
        "familyName": "Kasturiya",
        "alternateName": ["Rahul Kasturiya", "Primuez AI", "Rahul Primuez", "Primmius"],
        "url": "https://primuez.in",
        "image": {
          "@type": "ImageObject",
          "url": "https://primuez.in/opengraph-image.png",
          "width": 1200,
          "height": 630
        },
        "sameAs": [
          "https://github.com/Primuez",
          "https://github.com/Primmius",
          "https://youtube.com/@primuez",
          "https://x.com/Primuez",
          "https://linkedin.com/in/rahul-kasturiya-796910363",
          "https://www.credly.com/users/rahul-kasturiya",
          "https://ink-twin.primuez.in",
          "https://primuezsure.primuez.in"
        ],
        "jobTitle": "Forward Deployed AI & Full-Stack Systems Engineer",
        "description": "Primuez (Rahul Kasturiya) is a Forward Deployed AI & Full-Stack Systems Engineer, Triple Oracle AI Certified Developer, 7x Linux Foundation Credentialed Builder, and creator of InkTwin and PrimuezSure Advisor.",
        "knowsAbout": [
          "Forward Deployed AI Engineering",
          "Full-Stack AI SaaS Development",
          "Autonomous AI Agents",
          "Model Context Protocol (MCP)",
          "TypeScript & Next.js",
          "Python & FastAPI",
          "Oracle Cloud Infrastructure (OCI)",
          "Cybersecurity & Threat Defense",
          "Odoo ERP & Enterprise Systems Integration",
          "Cloudflare Workers & Serverless Edge",
          "Workflow Orchestration & n8n"
        ],
        "worksFor": {
          "@type": "Organization",
          "name": "Primuez — Forward Deployed AI & Systems Engineering",
          "url": "https://primuez.in"
        },
        "address": {
          "@type": "PostalAddress",
          "addressLocality": "Raipur / Durg",
          "addressRegion": "Chhattisgarh",
          "addressCountry": "IN"
        }
      },
      {
        "@type": "WebSite",
        "@id": "https://primuez.in/#website",
        "url": "https://primuez.in",
        "name": "Primuez",
        "publisher": { "@id": "https://primuez.in/#person" },
        "inLanguage": "en-IN"
      }
    ]
  };

  return (
    <html lang="en" suppressHydrationWarning className={`dark ${spaceMono.variable} ${syne.variable}`} style={{ backgroundColor: '#0a0a0f', color: '#ffffff', colorScheme: 'dark' }}>
      <body suppressHydrationWarning style={{ backgroundColor: '#0a0a0f', color: '#ffffff', colorScheme: 'dark' }} className="bg-[#0a0a0f] text-[#ffffff] font-sans antialiased selection:bg-[#00f0ff]/20 selection:text-white overflow-x-hidden">
        <div
          aria-hidden="true"
          className="hidden md:block fixed inset-0 pointer-events-none z-50 opacity-[0.035] mix-blend-overlay gpu-accelerated"
        >
          <svg className="w-full h-full">
            <filter id="noiseFilter">
              <feTurbulence type="fractalNoise" baseFrequency="0.8" numOctaves="3" stitchTiles="stitch" />
            </filter>
            <rect width="100%" height="100%" filter="url(#noiseFilter)" />
          </svg>
        </div>
        <script
          id="json-ld"
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }}
        />
        {children}
      </body>
    </html>
  );
}
