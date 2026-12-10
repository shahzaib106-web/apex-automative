import Link from 'next/link';
import { Reveal } from '@/components/reveal';
import { notFound } from 'next/navigation';
import { Photo, QuoteButton, QuotePanel, ProductGrid } from '@/components/sections';
import { publishedProducts } from '@/lib/storage';
import { meta, siteUrl, jsonLd } from '@/lib/seo';
export const dynamic = 'force-dynamic';
type Props = {
    params: Promise<{
        slug: string;
    }>;
};
async function product(slug: string) { return (await publishedProducts()).find(p => p.slug === slug); }
export async function generateMetadata({ params }: Props) { const p = await product((await params).slug); return p ? meta(p.seoTitle || p.title, p.seoDescription || p.summary, `/products/${p.slug}`, p.image) : { title: 'Product not found' }; }
export default async function ProductDetails({ params }: Props) {
    const p = await product((await params).slug);
    if (!p)
        notFound();
    const href = `/request-a-quote?product=${encodeURIComponent(p.slug)}`;
    const specs = { ...p.specs, 'Vehicle fitment': p.fitment };
    return <div className="shell section-space space-y-10"><nav aria-label="Breadcrumb" className="text-muted text-sm"><Link href="/" className="hover:text-accent">Home</Link> / <Link href="/products" className="hover:text-accent">Products</Link> / <span aria-current="page">{p.title}</span></nav><div className="grid md:grid-cols-2 gap-10 items-center"><div><Photo src={p.image} alt={p.alt} priority className="aspect-[1.4] detail-product-image"/>{(p.images || []).length > 1 && <div className="grid grid-cols-3 gap-3 mt-3">{(p.images || []).slice(1).map((src, i) => <Photo key={src} src={src} alt={`${p.alt} — view ${i + 2}`} className="aspect-square detail-product-image"/>)}</div>}</div><div><p className="eyebrow">Product details</p><h1>{p.title}</h1><p className="intro mt-4">{p.summary}</p><p className="mt-3 text-muted">{p.description}</p><div className="flex flex-wrap gap-3 mt-6"><QuoteButton href={href}/><QuoteButton href={`/contact?product=${encodeURIComponent(p.slug)}`} outline>Ask a question</QuoteButton></div><p className="detail-note">Dimensions, material and vehicle fitment must be confirmed before ordering.</p></div></div><Reveal><section><h2 className="mb-5">Specifications</h2><table className="w-full border-collapse"><tbody>{Object.entries(specs).map(([name, value]) => <tr key={name} className="table-row"><th scope="row" className="w-2/5 text-left p-4 font-semibold">{name}</th><td className="p-4 text-muted">{value || 'Contact us'}</td></tr>)}</tbody></table></section></Reveal><ProductGrid title="Related components" products={(await publishedProducts()).filter(x => x.slug !== p.slug && x.category === p.category).slice(0, 3)}/><QuotePanel href={href}/><script type="application/ld+json" dangerouslySetInnerHTML={{ __html: jsonLd({ '@context': 'https://schema.org', '@type': 'BreadcrumbList', itemListElement: [{ '@type': 'ListItem', position: 1, name: 'Home', item: siteUrl() + '/' }, { '@type': 'ListItem', position: 2, name: 'Products', item: siteUrl() + '/products' }, { '@type': 'ListItem', position: 3, name: p.title, item: siteUrl() + '/products/' + p.slug }] }) }}/></div>;
}
