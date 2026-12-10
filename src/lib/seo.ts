import type { Metadata } from 'next';
export const siteUrl = () => (process.env.SITE_URL || 'http://localhost:3000').replace(/\/$/, '');
export const meta = (title: string, description: string, path: string, image?: string): Metadata => ({ title, description, alternates: { canonical: path }, openGraph: { title: `${title} | Sahiwal Automative`, description, url: path, siteName: 'Sahiwal Automative', type: 'website', ...(image ? { images: [{ url: image }] } : {}) } });
export function jsonLd(data: unknown) { return JSON.stringify(data).replace(/</g, '\\u003c'); }
