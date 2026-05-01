import type { Metadata, Viewport } from 'next';
import { Fraunces, Plus_Jakarta_Sans } from 'next/font/google';
import './globals.css';

// Fraunces is a variable font. Using axes (opsz, SOFT) means we omit `weight`
// and rely on the variable wght axis. That gives us the optical sizing the
// brand calls for at display sizes.
const fraunces = Fraunces({
  subsets: ['latin'],
  variable: '--font-fraunces',
  display: 'swap',
  style: ['normal', 'italic'],
  axes: ['SOFT'],
});

const jakarta = Plus_Jakarta_Sans({
  subsets: ['latin'],
  variable: '--font-jakarta',
  display: 'swap',
});

export const metadata: Metadata = {
  metadataBase: new URL('https://tot.zone'),
  title: {
    default: 'tot.zone. teach a thing, learn a thing.',
    template: '%s · tot.zone',
  },
  description:
    "tot.zone is what the Facebook group was always trying to be. Simpler, safer, fairer. Built for the people already swapping tutors over WhatsApp across South Asia.",
  applicationName: 'tot.zone',
  manifest: '/manifest.json',
  icons: {
    icon: [
      { url: '/favicon.svg', type: 'image/svg+xml' },
      { url: '/icons/icon.svg', type: 'image/svg+xml' },
    ],
    apple: '/icons/icon.svg',
  },
  appleWebApp: {
    capable: true,
    title: 'tot.zone',
    statusBarStyle: 'default',
  },
  openGraph: {
    type: 'website',
    siteName: 'tot.zone',
    title: 'tot.zone. teach a thing, learn a thing.',
    description:
      "A platform where anyone in South Asia can teach what they know and learn what they don't. Same login, same person.",
  },
  twitter: {
    card: 'summary',
    title: 'tot.zone',
    description: "teach a thing. learn a thing. both, on one login.",
  },
  robots: {
    index: true,
    follow: true,
  },
};

export const viewport: Viewport = {
  themeColor: '#384959',
  width: 'device-width',
  initialScale: 1,
  viewportFit: 'cover',
  colorScheme: 'light',
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="en" className={`${fraunces.variable} ${jakarta.variable}`}>
      <body className="bg-cream text-brown antialiased">
        {children}
      </body>
    </html>
  );
}
