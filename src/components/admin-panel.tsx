'use client';
import { useState, type FormEvent } from 'react';
import { useRouter } from 'next/navigation';
import { Button, TextField, Alert } from '@mui/material';
import type { Product } from '@/data/catalog';
import type { PageCopy } from '@/data/pages';
import type { Lead } from '@/lib/storage';
export function AdminLogin({ enabled }: {
    enabled: boolean;
}) {
    const [password, setPassword] = useState('');
    const [message, setMessage] = useState('');
    const [busy, setBusy] = useState(false);
    const router = useRouter();
    async function submit(e: FormEvent) {
        e.preventDefault();
        setBusy(true);
        try {
            const r = await fetch('/api/admin/login', { method: 'POST', headers: { 'Content-Type': 'application/json' }, body: JSON.stringify({ password }) });
            const d = await r.json();
            if (r.ok)
                router.refresh();
            else
                setMessage(d.message);
        }
        catch {
            setMessage('Connection error.');
        }
        finally {
            setBusy(false);
        }
    }
    return <form onSubmit={submit} className="max-w-md space-y-5">{!enabled && <Alert severity="warning">Set ADMIN_PASSWORD and ADMIN_SESSION_SECRET to enable administration.</Alert>}<TextField type="password" label="Admin password" required fullWidth value={password} onChange={e => setPassword(e.target.value)} autoComplete="current-password"/><Button variant="contained" type="submit" disabled={!enabled || busy}>Sign in</Button>{message && <Alert severity="error">{message}</Alert>}</form>;
}
export function AdminPanel({ products: initialProducts, pages: initialPages, leads }: {
    products: Product[];
    pages: Record<string, PageCopy>;
    leads: Lead[];
}) {
    const [products, setProducts] = useState(initialProducts);
    const [pages, setPages] = useState(initialPages);
    const [message, setMessage] = useState('');
    const [error, setError] = useState(false);
    const [busy, setBusy] = useState(false);
    const router = useRouter();
    const edit = (index: number, key: keyof Product, value: unknown) => setProducts(prev => prev.map((p, i) => i === index ? { ...p, [key]: value } : p));
    async function request(url: string, method: string, data?: unknown) {
        setBusy(true);
        setMessage('');
        try {
            const r = await fetch(url, { method, headers: { 'Content-Type': 'application/json' }, ...(data ? { body: JSON.stringify(data) } : {}) });
            const d = await r.json();
            setMessage(d.message);
            setError(!r.ok);
            if (r.ok)
                router.refresh();
        }
        catch {
            setError(true);
            setMessage('Connection error.');
        }
        finally {
            setBusy(false);
        }
    }
    return <div className="space-y-10"><div className="flex flex-wrap gap-3"><Button variant="outlined" disabled={busy} onClick={() => request('/api/admin/logout', 'POST')}>Sign out</Button><Button variant="contained" disabled={busy} onClick={() => request('/api/admin/content', 'PUT', { products, pages })}>Save catalog and page content</Button></div>{message && <Alert severity={error ? 'error' : 'success'}>{message}</Alert>}<section className="space-y-4"><h2>Product catalog</h2><p className="text-muted">Edit product details, SEO, visibility and existing image filenames. Unpublish a product to hide it from the website.</p>{products.map((p, i) => <details key={i} className="border border-gray-200 rounded-lg p-5"><summary className="font-bold cursor-pointer">{p.title || 'New product'} — {p.published ? 'Published' : 'Draft'}</summary><div className="grid sm:grid-cols-2 gap-4 mt-5">{(['title', 'slug', 'category', 'image', 'alt', 'summary', 'description', 'fitment', 'seoTitle', 'seoDescription'] as const).map(k => <TextField key={k} label={k} value={p[k] || ''} onChange={e => edit(i, k, e.target.value)} fullWidth multiline={k === 'description'}/>)}{Object.entries(p.specs).map(([k, v]) => <TextField key={k} label={k} value={v} onChange={e => edit(i, 'specs', { ...p.specs, [k]: e.target.value })}/>)}<label className="flex gap-2 items-center"><input type="checkbox" checked={p.published} onChange={e => edit(i, 'published', e.target.checked)}/>Published</label><Button color="error" onClick={() => setProducts(prev => prev.filter((_, j) => j !== i))}>Remove product</Button></div></details>)}<Button variant="outlined" onClick={() => setProducts(prev => [...prev, { slug: '', title: '', category: '', image: '/images/hero-tubes.webp', alt: '', summary: '', description: '', specs: { Material: '', 'Outer diameter': '', 'Wall thickness': '', Length: '' }, fitment: '', published: false }])}>Add product</Button></section><section className="space-y-4"><h2>Page content</h2>{Object.entries(pages).map(([key, p]) => <details key={key} className="border border-gray-200 rounded-lg p-5"><summary className="font-bold cursor-pointer">{key}</summary><div className="grid sm:grid-cols-2 gap-4 mt-5">{(Object.keys(p) as (keyof PageCopy)[]).map(k => <TextField key={k} label={k} value={p[k] || ''} multiline={k === 'description' || k === 'sectionDescription'} onChange={e => setPages(prev => ({ ...prev, [key]: { ...prev[key], [k]: e.target.value } }))}/>)}</div></details>)}</section><section className="space-y-4"><h2>Enquiries</h2><a href="/api/admin/leads" className="text-accent underline">Export enquiries as CSV</a>{leads.length === 0 ? <p>No enquiries yet.</p> : <div className="overflow-x-auto"><table className="admin-table text-sm"><thead><tr>{['Date / type', 'Fields', 'Delivery', 'Status'].map(x => <th key={x} scope="col">{x}</th>)}</tr></thead><tbody>{leads.map(l => <tr key={l.id}><td>{l.createdAt}<br />{l.type}<br />{l.id}</td><td>{Object.entries(l.fields).map(([k, v]) => <p key={k} className="break-words max-w-xs"><strong>{k}: </strong>{v}</p>)}</td><td>{l.delivery}</td><td><select aria-label={`Status for ${l.id}`} value={l.status} disabled={busy} onChange={e => request('/api/admin/leads', 'PATCH', { id: l.id, status: e.target.value })}>{['new', 'reviewed', 'closed'].map(s => <option key={s}>{s}</option>)}</select></td></tr>)}</tbody></table></div>}</section></div>;
}
