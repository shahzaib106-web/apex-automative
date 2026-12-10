import Link from 'next/link';
import { SectionHeading, InfoCards } from '@/components/buyer-journey';
import { Hero, SplitSection, QuotePanel } from '@/components/sections';
import { assets } from '@/data/catalog';
import { getPage } from '@/lib/storage';
import { meta } from '@/lib/seo';
export const dynamic = 'force-dynamic';
export async function generateMetadata() { const p = await getPage('about'); return meta('About Us', p.description, '/about', p.image); }
export default async function About() { const p = await getPage('about'); return <><Hero copy={p}/><div className="shell section-space space-y-16"><SplitSection src={assets.manufacturing} alt="Illustrative tube manufacturing machinery"><p className="eyebrow">Our company</p><h2>{p.sectionTitle}</h2><p className="intro mt-4">{p.sectionDescription}</p><div className="flex flex-wrap gap-3 mt-7 text-accent font-semibold"><Link href="/manufacturing">Manufacturing</Link><span>·</span><Link href="/quality">Quality</Link><span>·</span><Link href="/products">Supply</Link></div></SplitSection><section><SectionHeading label="Working with APEX" title="A clear approach to supply"/><InfoCards items={[["Material", "Agree the required grade and finish."], ["Dimensions", "Review drawings and dimensional requirements."], ["Application", "Confirm intended use and fitment."]]}/></section><QuotePanel title="Let’s discuss your requirements"/></div></>; }
