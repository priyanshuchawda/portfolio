import type { Metadata, Viewport } from 'next';
import { Geist } from 'next/font/google';
import { SiteFooter } from '@/components/SiteFooter';
import { SiteHeader } from '@/components/SiteHeader';
import { StructuredData } from '@/components/StructuredData';
import { siteConfig } from '@/lib/site';
import { baseStructuredData } from '@/lib/structured-data';
import './globals.css';
import './brand-system.css';
import './personal-site.css';

const geistSans = Geist({
  variable: '--font-geist-sans',
  subsets: ['latin'],
  display: 'swap',
});

export const viewport: Viewport = {
  themeColor: [
    { media: '(prefers-color-scheme: light)', color: '#f8f7f4' },
    { media: '(prefers-color-scheme: dark)', color: '#171918' },
  ],
  width: 'device-width',
  initialScale: 1,
  maximumScale: 5,
};

const googleSiteVerification = process.env['GOOGLE_SITE_VERIFICATION'];

export const metadata: Metadata = {
  metadataBase: new URL(siteConfig.url),
  applicationName: `${siteConfig.name} Portfolio`,
  title: {
    default: 'Priyanshu Chawda — Software Engineering, Systems & AI',
    template: `%s | ${siteConfig.name}`,
  },
  description:
    'I build software across native applications, Android and applied AI, with an interest in the systems and performance behind them.',
  authors: [{ name: siteConfig.name, url: siteConfig.url }],
  creator: siteConfig.name,
  publisher: siteConfig.name,
  referrer: 'strict-origin-when-cross-origin',
  formatDetection: {
    email: false,
    address: false,
    telephone: false,
  },
  alternates: {
    canonical: '/',
    types: {
      'application/rss+xml': '/feed.xml',
    },
  },
  openGraph: {
    type: 'website',
    locale: siteConfig.locale,
    url: '/',
    title: siteConfig.title,
    description: siteConfig.description,
    siteName: siteConfig.name,
  },
  twitter: {
    card: 'summary_large_image',
    title: siteConfig.title,
    description: siteConfig.description,
    creator: siteConfig.twitterHandle,
    site: siteConfig.twitterHandle,
  },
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
  category: 'technology',
  ...(googleSiteVerification
    ? { verification: { google: googleSiteVerification } }
    : {}),
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en">
      <head>
        <StructuredData data={baseStructuredData} />
      </head>
      <body
        className={`${geistSans.variable} flex min-h-screen flex-col bg-background text-foreground antialiased`}
      >
        <a
          href="#main-content"
          className="skip-link fixed top-0 left-1/2 z-[100] -translate-x-1/2 -translate-y-full rounded-b-md bg-accent px-4 py-2 font-medium text-background transition-transform focus:translate-y-0"
        >
          Skip to main content
        </a>
        <SiteHeader />
        <div className="flex min-h-screen flex-col">
          {children}
          <SiteFooter />
        </div>
      </body>
    </html>
  );
}
