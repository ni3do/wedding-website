import type { Metadata, Viewport } from 'next';
import { Cormorant_Garamond, Cormorant_SC, Allura, Inter } from 'next/font/google';
import './globals.css';
import { weddingConfig } from '@/app/config/wedding.config';
import { ThemeProvider } from '@/app/components/theme/ThemeProvider';

// Wide-tracked classical serif for the HOCHZEITSFEIER / CARMEN headings
const cormorantSC = Cormorant_SC({
  variable: '--font-cormorant-sc',
  subsets: ['latin'],
  weight: ['400', '500', '600'],
  display: 'swap',
});

// Body serif — matches the smaller text on the invitation
const cormorant = Cormorant_Garamond({
  variable: '--font-cormorant',
  subsets: ['latin'],
  weight: ['300', '400', '500', '600'],
  style: ['normal', 'italic'],
  display: 'swap',
});

// Script accent — "the", "and", "Weitere Informationen folgen"
const allura = Allura({
  variable: '--font-allura',
  subsets: ['latin'],
  weight: ['400'],
  display: 'swap',
});

// System sans fallback for inputs / fine UI
const inter = Inter({
  variable: '--font-inter',
  subsets: ['latin'],
  display: 'swap',
});

const { couple, wedding } = weddingConfig;
const siteTitle = `${couple.partner1} & ${couple.partner2} — ${wedding.displayDate}`;
const siteDescription = `Hochzeitsfeier von ${couple.partner1} & ${couple.partner2} am ${wedding.displayDate} in ${wedding.locationShort}. Alle Informationen zum Anlass.`;

export const metadata: Metadata = {
  title: siteTitle,
  description: siteDescription,
  openGraph: {
    title: siteTitle,
    description: siteDescription,
    type: 'website',
    locale: 'de_CH',
  },
  twitter: {
    card: 'summary_large_image',
    title: siteTitle,
    description: siteDescription,
  },
};

export const viewport: Viewport = {
  themeColor: '#f3ece1',
  width: 'device-width',
  initialScale: 1,
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html
      lang="de"
      className={`${cormorantSC.variable} ${cormorant.variable} ${allura.variable} ${inter.variable}`}
    >
      <body className="antialiased">
        <ThemeProvider>{children}</ThemeProvider>
      </body>
    </html>
  );
}
