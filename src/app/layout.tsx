// File: src/app/layout.tsx
import type { Metadata, Viewport } from 'next';
import {
  Playfair_Display,
  Montserrat,
  Pinyon_Script,
  Cinzel,
  JetBrains_Mono,
} from 'next/font/google';
import './globals.css';

const playfairDisplay = Playfair_Display({
  subsets: ['latin'],
  variable: '--font-playfair-display',
  display: 'swap',
});

const montserrat = Montserrat({
  subsets: ['latin'],
  variable: '--font-montserrat',
  display: 'swap',
});

const jetbrainsMono = JetBrains_Mono({
  subsets: ['latin'],
  variable: '--font-mono',
  display: 'swap',
});

const pinyonScript = Pinyon_Script({
  subsets: ['latin'],
  weight: '400',
  variable: '--font-pinyon-script',
  display: 'swap',
});

const cinzel = Cinzel({
  subsets: ['latin'],
  variable: '--font-cinzel',
  display: 'swap',
});

const canonicalUrl = 'https://safuras.growsharecapital.org';
const defaultOgImage = `${canonicalUrl}/og/safuras-studio.jpg`;

export const metadata: Metadata = {
  metadataBase: new URL(canonicalUrl),
  alternates: {
    canonical: './',
  },
  title: {
    default: "Safura's Studio | Bakery, Henna & Fine Art",
    template: "%s | Safura's Studio",
  },
  description:
    "Small-batch artisan bakery, natural bridal and event henna appointments, live event waitlist check-in, and original studio artwork.",
  openGraph: {
    title: "Safura's Studio | Bakery, Henna & Fine Art",
    description:
      "Order small-batch baked goods, book bridal or event henna, join the live event line, and explore original studio art.",
    url: canonicalUrl,
    siteName: "Safura's Studio",
    locale: 'en_US',
    type: 'website',
    images: [
      {
        url: defaultOgImage,
        secureUrl: defaultOgImage,
        width: 1200,
        height: 630,
        type: 'image/jpeg',
        alt: "Safura's Bakery, Henna & Art Studio",
      },
    ],
  },
  twitter: {
    card: 'summary_large_image',
    title: "Safura's Studio | Bakery, Henna & Fine Art",
    description:
      "Small-batch artisan bakery, natural bridal and event henna, and original studio artwork.",
    images: [defaultOgImage],
  },
  robots: {
    index: true,
    follow: true,
  },
};

export const viewport: Viewport = {
  themeColor: '#FAF9F6',
  width: 'device-width',
  initialScale: 1,
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html
      lang="en"
      className={`${playfairDisplay.variable} ${montserrat.variable} ${jetbrainsMono.variable} ${pinyonScript.variable} ${cinzel.variable} scroll-smooth`}
      data-scroll-behavior="smooth"
    >
      <body className="bg-[#FAF9F6] text-[#1C1917] antialiased">
        {children}
      </body>
    </html>
  );
}
