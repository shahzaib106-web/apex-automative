import { TextLink } from '@/components/buyer-journey';
import { Hero } from '@/components/sections';
import { EnquiryForm } from '@/components/enquiry-form';
import { getPage, publishedProducts } from '@/lib/storage';
import { meta } from '@/lib/seo';
export const dynamic = 'force-dynamic';
export async function generateMetadata() { const p = await getPage('contact'); return meta('Contact Us', p.description, '/contact'); }
export default async function Contact({ searchParams }: {
    searchParams: Promise<{
        product?: string;
    }>;
}) { const [p, products, params] = await Promise.all([getPage('contact'), publishedProducts(), searchParams]); const product = products.find(x => x.slug === params.product); const contacts = [['Email', process.env.COMPANY_EMAIL], ['Phone / WhatsApp', process.env.COMPANY_PHONE], ['Factory address', process.env.COMPANY_ADDRESS]]; return <><Hero copy={p}/><div className="shell section-space grid md:grid-cols-[0.85fr_1.15fr] gap-10 lg:gap-16"><section><h2 className="mb-8">{p.sectionTitle}</h2><dl className="contact-details">{contacts.map(([label, value]) => <div key={label}><dt className="font-bold">{label}</dt><dd className="m-0 text-muted break-words">{value ? (label === 'Email' ? <a href={`mailto:${value}`}>{value}</a> : label === 'Phone / WhatsApp' ? <a href={`tel:${value}`}>{value}</a> : value) : 'To be confirmed'}</dd></div>)}</dl><div className="v3-alt p-5 mt-6 rounded-md">For pricing and bulk orders, use the dedicated quotation form.<TextLink href="/request-a-quote">Request a quote</TextLink></div></section><section><EnquiryForm kind="contact" initial={product ? { product: product.slug, subject: `Enquiry about ${product.title}` } : {}}/></section></div></>; }
