import { BuyerSteps, TextLink } from '@/components/buyer-journey';
import { Hero } from '@/components/sections';
import { EnquiryForm } from '@/components/enquiry-form';
import { getPage, publishedProducts } from '@/lib/storage';
import { meta } from '@/lib/seo';
export const dynamic = 'force-dynamic';
export async function generateMetadata() { const p = await getPage('quote'); return meta('Request a Quote', p.description, '/request-a-quote'); }
export default async function Quote({ searchParams }: {
    searchParams: Promise<{
        product?: string;
    }>;
}) { const [p, products, params] = await Promise.all([getPage('quote'), publishedProducts(), searchParams]); return <><Hero copy={p}/><div className="shell section-space grid md:grid-cols-[0.75fr_1.25fr] gap-10 lg:gap-16"><section><p className="eyebrow">Product enquiries</p><h2>{p.sectionTitle}</h2><p className="intro mt-4">{p.sectionDescription}</p><BuyerSteps items={[["Product details", "Select a component or choose a custom part."], ["Technical requirements", "Share quantities, dimensions and references."], ["Contact information", "Provide details for a response."]]}/><div className="v3-alt p-5 mt-6 rounded-md">Not sure which product? <TextLink href="/products">Browse the catalog</TextLink></div></section><section><EnquiryForm kind="quote" products={products.map(({ slug, title }) => ({ slug, title }))} initial={products.some(x => x.slug === params.product) ? { product: params.product! } : {}}/></section></div></>; }
