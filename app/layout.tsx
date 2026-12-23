import type { Metadata } from 'next';
import {
  JetBrains_Mono,
  Plus_Jakarta_Sans,
  Space_Grotesk,
} from 'next/font/google';
import type { PropsWithChildren } from 'react';
import { Navbar } from '@app/components/Navbar';
import { ThemeProvider } from '@app/components/ThemeProvider';
import './globals.css';

const spaceGrotesk = Space_Grotesk({
  subsets: ['latin'],
  variable: '--font-display',
  display: 'swap',
});

const plusJakarta = Plus_Jakarta_Sans({
  subsets: ['latin'],
  variable: '--font-sans',
  display: 'swap',
});

const jetbrainsMono = JetBrains_Mono({
  subsets: ['latin'],
  variable: '--font-mono',
  display: 'swap',
});

export const metadata: Metadata = {
  metadataBase: new URL('https://ilopezro.github.io'),
  title: 'Isai Lopez Rodas — Software Engineer',
  description:
    'Personal site of Isai Lopez Rodas, Forward Deployed Engineer in the San Francisco Bay Area building tactile frontend interfaces, type-safe SDKs, and full-stack products.',
  openGraph: {
    title: 'Isai Lopez Rodas — Software Engineer',
    description:
      'Forward Deployed Engineer in the Bay Area. Tactile frontend craft, type-safe SDKs, and full-stack web products.',
    url: 'https://ilopezro.github.io',
    siteName: 'Isai Lopez Rodas',
    type: 'website',
  },
  twitter: {
    card: 'summary',
    title: 'Isai Lopez Rodas — Software Engineer',
    description:
      'Forward Deployed Engineer in the Bay Area. Tactile frontend craft, type-safe SDKs, and full-stack web products.',
  },
};

export default function RootLayout({ children }: PropsWithChildren) {
  return (
    <html
      lang='en'
      data-vibe='sunshine'
      className={`${spaceGrotesk.variable} ${plusJakarta.variable} ${jetbrainsMono.variable}`}
    >
      <body className='min-h-screen antialiased'>
        <ThemeProvider>
          <Navbar />
          <main>{children}</main>
        </ThemeProvider>
      </body>
    </html>
  );
}
