import Link from 'next/link';
import { Reveal } from './reveal';
export function QuickLinks() { return <div className="buyer-links"><div className="shell buyer-grid">{[['01', 'Browse brake cylinders', 'Product range', '/products'], ['02', 'Manufacturing & quality', 'Our approach', '/manufacturing'], ['03', 'Confirm vehicle fitment', 'Request a technical review', '/vehicle-compatibility']].map(([n, t, d, h]) => <Link href={h} key={h}><span className="index-label">{n}</span><span><strong>{t}</strong><small>{d}</small></span><span className="link-arrow" aria-hidden="true">→</span></Link>)}</div></div>; }
export function SectionHeading({ label, title, description, action }: {
    label: string;
    title: string;
    description?: string;
    action?: React.ReactNode;
}) { return <Reveal><div className="section-heading"><div><p className="eyebrow">{label}</p><h2>{title}</h2>{description && <p className="text-muted mt-3 max-w-[650px]">{description}</p>}</div>{action}</div></Reveal>; }
export function InfoCards({ items }: {
    items: string[][];
}) { return <div className="grid gap-6 md:grid-cols-3">{items.map(([title, description], i) => <Reveal key={title} delay={i * 60} className="info-card"><span className="index-label">0{i + 1}</span><h3>{title}</h3><p className="text-muted mt-3">{description}</p></Reveal>)}</div>; }
export function BuyerSteps({ items }: {
    items: string[][];
}) { return <ol className="buyer-steps">{items.map(([title, description], i) => <li key={title}><b>{i + 1}</b><div><strong>{title}</strong><p>{description}</p></div></li>)}</ol>; }
export function TextLink({ href, children }: {
    href: string;
    children: React.ReactNode;
}) { return <Link className="v3-text-link" href={href}>{children}<span aria-hidden="true">→</span></Link>; }
