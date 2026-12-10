import { Hero, ProductGrid, QuotePanel } from '@/components/sections';
import { getPage, publishedProducts } from '@/lib/storage';
import { meta } from '@/lib/seo';
export const dynamic = 'force-dynamic';
export async function generateMetadata() { const p = await getPage('products'); return meta('Products', p.description, '/products', p.image); }
export default async function Products() { const [p, products] = await Promise.all([getPage('products'), publishedProducts()]); return <><Hero copy={p}/><div className="shell section-space space-y-10"><ProductGrid products={products} title="Browse products"/><QuotePanel title="Can't find your cylinder?" description="Tell us your vehicle model and part code and we will confirm availability."/></div></>; }
