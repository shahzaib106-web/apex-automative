import { authorized, adminEnabled } from '@/lib/security';
import { getProducts, getPages, listLeads } from '@/lib/storage';
import { AdminLogin, AdminPanel } from '@/components/admin-panel';
export const dynamic = 'force-dynamic';
export const metadata = { title: 'Administration', robots: { index: false, follow: false } };
export default async function Admin() { const loggedIn = await authorized(); return <div className="shell section-space space-y-7"><h1>Administration</h1>{loggedIn ? <AdminPanel products={await getProducts()} pages={await getPages()} leads={await listLeads()}/> : <AdminLogin enabled={adminEnabled()}/>}</div>; }
