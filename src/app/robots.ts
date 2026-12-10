import type { MetadataRoute } from 'next';
import { siteUrl } from '@/lib/seo';
export default function robots(): MetadataRoute.Robots { const live = siteUrl().startsWith('https://'); return { rules: { userAgent: '*', allow: live ? '/' : undefined, disallow: live ? ['/admin', '/api/'] : '/' }, ...(live ? { sitemap: siteUrl() + '/sitemap.xml' } : {}) }; }
