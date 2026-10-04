import type { Metadata, Viewport } from 'next';
import './globals.css';
import { AppProviders } from '@/providers/AppProviders';
import { SiteShell } from '@/components/layout/SiteShell';
import { OfflineBanner } from '@/components/shared/OfflineBanner';
import { StickyCartBar } from '@/components/shared/StickyCartBar';
import { business } from '@/data/business';

const siteUrl = process.env.NEXT_PUBLIC_SITE_URL ?? 'http://localhost:3000';

export const metadata: Metadata = {
  metadataBase: new URL(siteUrl),
  title: { default: 'Chick N Chunks | Premium Fast Food', template: '%s | Chick N Chunks' },
  description: business.description,
  alternates: { canonical: '/' },
  openGraph: {
    type: 'website',
    title: 'Chick N Chunks',
    description: business.description,
    siteName: 'Chick N Chunks',
    images: ['/og-card.svg']
  },
  twitter: { card: 'summary_large_image', title: 'Chick N Chunks', description: business.description, images: ['/og-card.svg'] },
  robots: { index: true, follow: true }
};

export const viewport: Viewport = { themeColor: '#111111', width: 'device-width', initialScale: 1, viewportFit: 'cover' };

export default function RootLayout({ children }: Readonly<{ children: React.ReactNode }>) {
  return (
    <html lang="en">
      <body>
        <AppProviders>
          <OfflineBanner />
          <SiteShell>{children}</SiteShell>
          <StickyCartBar />
        </AppProviders>
      </body>
    </html>
  );
}
