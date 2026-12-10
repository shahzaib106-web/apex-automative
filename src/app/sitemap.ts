import type { MetadataRoute } from 'next';
import { publishedProducts } from '@/lib/storage';
import { siteUrl } from '@/lib/seo';
export const dynamic = 'force-dynamic';
export default async function sitemap(): Promise<MetadataRoute.Sitemap> { return ['', '/about', '/products', '/manufacturing', '/quality', '/vehicle-compatibility', '/contact', '/request-a-quote', '/privacy', ...(await publishedProducts()).map(p => '/products/' + p.slug)].map(p => ({ url: siteUrl() + (p || '/') })); }
