import Link from 'next/link';
import Image from 'next/image';
import { QuoteButton } from './quote-button';
import { publishedProducts } from '@/lib/storage';
const company = [['About us', '/about'], ['Manufacturing', '/manufacturing'], ['Quality control', '/quality'], ['Contact us', '/contact']];
function FooterLinks({ title, links }: {
    title: string;
    links: string[][];
}) {
    return <div><h2>{title}</h2><ul>{links.map(([label, href]) => <li key={href}><Link href={href}>{label}</Link></li>)}</ul></div>;
}
export async function Footer() {
    const catalog = [['All products', '/products'], ...(await publishedProducts()).slice(0, 6).map(p => [p.title, `/products/${p.slug}`]), ['Vehicle compatibility', '/vehicle-compatibility']];
    return <footer className="site-footer"><div className="shell">
    <div className="footer-grid"><div className="footer-brand"><Link href="/" aria-label="Sahiwal Automative home"><Image src="/images/logo.webp" width={224} height={64} alt="Sahiwal Automative" className="footer-logo"/></Link><p>Brake wheel cylinders, brake master cylinders and related brake components for commercial vehicles.</p></div>
      <FooterLinks title="Company" links={company}/><FooterLinks title="Products & applications" links={catalog}/>
      <div className="footer-contact"><h2>Start an enquiry</h2><p>Send your vehicle model, part code and bulk order requirements.</p><QuoteButton /></div>
    </div><div className="footer-bottom"><span>© {new Date().getFullYear()} Sahiwal Automative. All rights reserved.</span><Link href="/privacy">Privacy policy</Link></div>
  </div></footer>;
}
