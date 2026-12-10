import Link from 'next/link';
export default function NotFound() { return <div className="shell section-space"><p className="eyebrow">404</p><h1>Page not found</h1><p className="mt-4 text-muted">The page you requested may have moved.</p><Link className="inline-block mt-6 text-accent underline" href="/">Return to home</Link></div>; }
