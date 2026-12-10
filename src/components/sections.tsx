import Image from 'next/image';
import Link from 'next/link';
import ArrowForwardIcon from '@mui/icons-material/ArrowForward';
import type { Product } from '@/data/catalog';
import type { PageCopy } from '@/data/pages';
import { Reveal } from './reveal';
export { QuoteButton } from './quote-button';
import { QuoteButton } from './quote-button';
import { SectionHeading, TextLink } from './buyer-journey';
export function Photo({ src, alt, priority = false, className = '' }: {
    src: string;
    alt: string;
    priority?: boolean;
    className?: string;
}) { return <div className={`photo relative overflow-hidden rounded-lg ${className}`}><Image src={src} alt={alt} fill sizes="(max-width: 767px) 100vw, (max-width: 1023px) 50vw, 600px" priority={priority} className="object-cover"/></div>; }
export function Hero({ copy, cta = false }: {
    copy: PageCopy;
    cta?: boolean;
}) { return <section className={`light-hero ${cta ? 'home-hero' : ''} ${!copy.image ? 'compact-hero' : ''}`}><div className="shell">{!cta && <nav aria-label="Breadcrumb" className="v3-crumb"><Link href="/">Home</Link> / <span aria-current="page">{copy.eyebrow}</span></nav>}</div><div className={`shell hero-grid ${copy.image ? 'grid md:grid-cols-2 gap-8 lg:gap-16 items-center' : ''}`}><div className="hero-copy max-w-[650px]"><p className="eyebrow">{copy.eyebrow}</p><h1>{copy.title}</h1><p className="intro mt-4">{copy.description}</p>{cta && <div className="mt-7 flex gap-3 flex-wrap hero-actions"><QuoteButton href="/products">Browse products</QuoteButton><QuoteButton outline/></div>}</div>{copy.image && <div className="hero-visual"><div data-parallax="0.06" className="parallax-media"><Photo src={copy.image} alt={copy.alt || 'Illustrative automotive component'} priority className="aspect-[1.45] hero-photo hero-image"/></div><p className="image-caption">Illustrative image</p></div>}</div></section>; }
export function QuotePanel({ title = 'Need a quotation?', description = 'Tell us your requirements.', href = '/request-a-quote' }: {
    title?: string;
    description?: string;
    href?: string;
}) { return <Reveal className="quote-panel rounded-lg px-6 py-6 sm:px-8 flex flex-col sm:flex-row sm:items-center justify-between gap-5"><div><h2 className="!text-[25px] !mb-2">{title}</h2><p className="text-muted">{description}</p></div><div className="shrink-0"><QuoteButton href={href}/></div></Reveal>; }
export function ProductGrid({ products, title = 'Our products' }: {
    products: Product[];
    title?: string;
}) { return <section><SectionHeading label="Product portfolio" title={title} description="Choose a product family to review its requirements and request a quote." action={title === "Browse products" ? undefined : <TextLink href="/products">View all products</TextLink>}/>{products.length === 0 ? <p className="bg-mist rounded p-6">No products are published. <Link href="/contact" className="text-accent underline">Contact us</Link> for assistance.</p> : <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">{products.map((p, i) => <Reveal key={p.slug} delay={(i % 3) * 110} variant="zoom"><Link href={`/products/${p.slug}`} className="group product-card block"><div className="relative aspect-[1.65] overflow-hidden bg-mist"><Image src={p.image} alt={p.alt} fill sizes="(max-width: 639px) 100vw, (max-width: 1023px) 50vw, 400px" className="object-contain transition-transform duration-500 group-hover:scale-[1.035]"/></div><div className="px-6 pt-5"><span className="index-label">PRODUCT / {String(i + 1).padStart(2, '0')} · {p.category}</span></div><div className="flex items-center justify-between gap-2 px-6 pt-2 pb-2"><h3 className="!text-xl group-hover:text-accent">{p.title}</h3></div><p className="product-summary px-6 pb-5">{p.summary}</p><div className="card-action mx-6 mt-auto mb-5">View product details <ArrowForwardIcon fontSize="small"/></div></Link></Reveal>)}</div>}</section>; }
export function SplitSection({ src, alt, children }: {
    src: string;
    alt: string;
    children: React.ReactNode;
}) { return <Reveal variant="left" className="grid md:grid-cols-2 items-center gap-8 lg:gap-14"><div><div data-parallax="0.05" className="parallax-media"><Photo src={src} alt={alt} className="aspect-[1.55]"/></div><p className="image-caption">Illustrative image</p></div><div>{children}</div></Reveal>; }
