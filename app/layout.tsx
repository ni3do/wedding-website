import type { Metadata } from 'next';
import { Great_Vibes, Montserrat } from 'next/font/google';
import './globals.css';

const greatVibes = Great_Vibes({
  variable: '--font-serif',
  subsets: ['latin'],
  weight: ['400'],
  display: 'swap',
});

const montserrat = Montserrat({
  variable: '--font-sans',
  subsets: ['latin'],
  weight: ['300', '400', '500', '600'],
  display: 'swap',
});

export const metadata: Metadata = {
  title: 'Simon & Carmen - April 23, 2026',
  description: 'Join us in celebrating our wedding day at Zivilstandesamt Dielsdorf',
  openGraph: {
    title: 'Simon & Carmen Wedding',
    description: 'Join us in celebrating our wedding day on April 23, 2026',
    type: 'website',
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" className={`${greatVibes.variable} ${montserrat.variable}`}>
      <body className="antialiased">{children}</body>
    </html>
  );
}
