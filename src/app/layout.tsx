import type { Metadata } from 'next';
import type { ReactNode } from 'react';
import { Header } from '@/components/header';
import { ScrollControls } from '@/components/scroll-controls';
import { Footer } from '@/components/footer';
import { Providers } from '@/components/theme';
import { siteUrl, jsonLd } from '@/lib/seo';
import './globals.css';
export const metadata: Metadata = { metadataBase: new URL(siteUrl()), title: { default: 'Sahiwal Automative', template: '%s | Sahiwal Automative' }, description: 'Brake wheel cylinders, brake master cylinders and related brake components for commercial vehicles.', robots: process.env.SITE_URL?.startsWith('https://') ? { index: true, follow: true } : { index: false, follow: false } };
export default function RootLayout({ children }: {
    children: ReactNode;
}) { return <html lang="en"><body><Providers><a className="skip-link" href="#main">Skip to content</a><ScrollControls /><Header /><main id="main" tabIndex={-1} className="min-h-[55vh]">{children}</main><Footer /></Providers><script type="application/ld+json" dangerouslySetInnerHTML={{ __html: jsonLd({ '@context': 'https://schema.org', '@type': 'Organization', name: 'Sahiwal Automative', url: siteUrl() }) }}/></body></html>; }
