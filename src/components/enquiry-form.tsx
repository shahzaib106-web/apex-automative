'use client';
import { useState, useRef, type FormEvent } from 'react';
import { Alert, Button, CircularProgress, TextField, MenuItem } from '@mui/material';
import Link from 'next/link';
import { schemas } from '@/lib/validation';
type Kind = 'contact' | 'quote' | 'fitment';
type Field = {
    name: string;
    label: string;
    placeholder?: string;
    type?: string;
    multiline?: boolean;
    wide?: boolean;
    optional?: boolean;
    options?: {
        value: string;
        label: string;
    }[];
};
const email: Field = { name: 'email', label: 'Email', placeholder: 'Your email', type: 'email' };
const name: Field = { name: 'name', label: 'Name', placeholder: 'Your name' };
const reference: Field = { name: 'reference', label: 'Part number or drawing reference (optional)', placeholder: 'Reference description', wide: true, optional: true };
const fields: Record<Kind, Field[]> = { contact: [name, email, { name: 'subject', label: 'Subject', placeholder: 'How can we help?', wide: true }, { name: 'message', label: 'Message', placeholder: 'Write your message', multiline: true, wide: true }], quote: [{ ...name, label: 'Full name' }, { name: 'company', label: 'Company', placeholder: 'Company name' }, email, { name: 'phone', label: 'Phone', placeholder: 'Phone number', type: 'tel' }, { name: 'product', label: 'Product', placeholder: 'Select product' }, { name: 'quantity', label: 'Quantity', type: 'number', placeholder: 'Required quantity' }, { name: 'specifications', label: 'Specifications / requirements', placeholder: 'Dimensions, materials and other requirements', multiline: true, wide: true }, reference], fitment: [{ name: 'make', label: 'Vehicle make', placeholder: 'Enter make' }, { name: 'model', label: 'Vehicle model', placeholder: 'Enter model' }, { name: 'year', label: 'Model year', placeholder: 'Enter year', type: 'number' }, email, reference] };
export function EnquiryForm({ kind, initial = {}, products = [] }: {
    kind: Kind;
    initial?: Record<string, string>;
    products?: {
        slug: string;
        title: string;
    }[];
}) {
    const [values, setValues] = useState<Record<string, string>>(initial);
    const [errors, setErrors] = useState<Record<string, string>>({});
    const [status, setStatus] = useState<{
        severity: 'success' | 'error' | 'warning';
        message: string;
    } | null>(null);
    const [busy, setBusy] = useState(false);
    const [submitted, setSubmitted] = useState(false);
    const trap = useRef<HTMLInputElement>(null);
    const feedback = useRef<HTMLDivElement>(null);
    const columns = 'sm:grid-cols-2';
    const submitLabel = { contact: 'Send message', quote: 'Submit quotation request', fitment: 'Request fitment review' }[kind];
    async function submit(e: FormEvent<HTMLFormElement>) {
        e.preventDefault();
        if (busy || submitted)
            return;
        setErrors({});
        setStatus(null);
        const validated = schemas[kind].safeParse(values);
        if (!validated.success) {
            const problems = Object.fromEntries(validated.error.issues.map(i => [String(i.path[0]), i.message]));
            setErrors(problems);
            setStatus({ severity: 'error', message: 'Please correct the highlighted fields.' });
            setTimeout(() => document.getElementById(`${kind}-${Object.keys(problems)[0]}`)?.focus(), 0);
            return;
        }
        setBusy(true);
        try {
            const response = await fetch('/api/enquiries', { method: 'POST', headers: { 'Content-Type': 'application/json' }, body: JSON.stringify({ type: kind, fields: values, website: trap.current?.value || '' }) });
            const data = await response.json();
            if (!response.ok) {
                setErrors(Object.fromEntries((data.errors || []).map((x: {
                    field: string;
                    message: string;
                }) => [x.field, x.message])));
                setStatus({ severity: 'error', message: data.message || 'Please try again.' });
                return;
            }
            setStatus({ severity: data.delivery === 'failed' || data.delivery === 'not-configured' ? 'warning' : 'success', message: data.message });
            setSubmitted(true);
            // Preserve entered data and selected product for reference.
            if (data.delivery === 'sent') {
                window.dispatchEvent(new CustomEvent(`${kind}_submit_success`));
            }
        }
        catch {
            setStatus({ severity: 'error', message: 'Unable to submit. Check your connection and try again.' });
        }
        finally {
            setBusy(false);
            setTimeout(() => feedback.current?.focus(), 0);
        }
    }
    return <form noValidate onSubmit={submit} className="form-layout enquiry-card"><div><h2 className="!text-[26px]">{{ contact: "Send an enquiry", quote: "Your quotation details", fitment: "Vehicle details" }[kind]}</h2><p className="text-sm text-muted mt-2">Fields marked * are required. {kind === 'fitment' ? 'A specialist must confirm compatibility.' : ''}</p></div><div className={`grid gap-5 ${columns}`}>{fields[kind].map(f => { const opts = f.name === 'product' ? [...products.map(p => ({ value: p.slug, label: p.title })), { value: 'other', label: 'Other / custom component' }] : undefined; return <div className={`field min-w-0 ${f.wide ? 'col-span-full' : ''}`} key={f.name}><label htmlFor={`${kind}-${f.name}`}>{f.label}{!f.optional && <span className="text-accent"> *</span>}</label><TextField id={`${kind}-${f.name}`} name={f.name} fullWidth size="small" placeholder={f.placeholder} required={!f.optional} type={f.type || 'text'} multiline={f.multiline} minRows={f.multiline ? 4 : undefined} select={Boolean(opts)} value={values[f.name] || ''} error={Boolean(errors[f.name])} helperText={errors[f.name]} onChange={e => { setValues(prev => ({ ...prev, [f.name]: e.target.value })); setErrors(prev => ({ ...prev, [f.name]: '' })); setStatus(null); setSubmitted(false); }} slotProps={{ htmlInput: { maxLength: f.multiline ? 4000 : f.name === 'reference' ? 500 : 160, ...(f.name === 'quantity' ? { min: 1, step: 1 } : f.name === 'year' ? { min: 1886, max: new Date().getFullYear() + 1, step: 1 } : {}) } }}>{opts?.map(o => <MenuItem key={o.value} value={o.value}>{o.label}</MenuItem>)}</TextField></div>; })}</div><div aria-hidden="true" className="absolute -left-[10000px] w-px h-px overflow-hidden"><label htmlFor={`${kind}-website`}>Leave blank</label><input id={`${kind}-website`} ref={trap} tabIndex={-1} autoComplete="off" name="website"/></div><p className="text-sm text-muted">By submitting, you agree that your details may be used to respond to this enquiry. <Link href="/privacy" className="text-accent underline">Privacy notice</Link>.</p><div><Button type="submit" variant="contained" disabled={busy || submitted} startIcon={busy ? <CircularProgress size={17} color="inherit"/> : undefined}>{busy ? 'Submitting…' : submitted ? 'Request recorded' : submitLabel}</Button></div><div ref={feedback} tabIndex={-1} aria-live="polite">{status && <Alert severity={status.severity}>{status.message}</Alert>}</div></form>;
}
