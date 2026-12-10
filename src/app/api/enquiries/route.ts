import { NextResponse } from 'next/server';
import { randomUUID } from 'node:crypto';
import { enquirySchema } from '@/lib/validation';
import { sameOrigin, rateLimit, clientKey, smallJson, failure } from '@/lib/security';
import { saveLead, publishedProducts, type Lead } from '@/lib/storage';
import { notify, mailConfigured } from '@/lib/mail';
export const runtime = 'nodejs';
export async function POST(req: Request) {
    if (!sameOrigin(req))
        return failure('Request origin is not permitted.', 403);
    if (!rateLimit('enquiry:' + clientKey(req), 10))
        return failure('Too many attempts. Please try again shortly.', 429);
    let raw: unknown;
    try {
        raw = await smallJson(req);
    }
    catch {
        return failure('Invalid request.');
    }
    if (!raw || typeof raw !== 'object')
        return failure('Invalid request.');
    if ('website' in raw && raw.website)
        return failure('Invalid submission.');
    const parsed = enquirySchema.safeParse(raw);
    if (!parsed.success)
        return NextResponse.json({ message: 'Please check the highlighted fields.', errors: parsed.error.issues.map(i => ({ field: i.path.at(-1), message: i.message })) }, { status: 422 });
    const { type, fields } = parsed.data;
    if (type === 'quote' && fields.product !== 'other' && !(await publishedProducts()).some(p => p.slug === fields.product))
        return failure('Please select an available product.', 422);
    const source = { contact: '/contact', quote: '/request-a-quote', fitment: '/vehicle-compatibility' }[type];
    const lead: Lead = { id: randomUUID(), type, fields, source, createdAt: new Date().toISOString(), delivery: 'pending', status: 'new' };
    if (process.env.NODE_ENV === 'production' && !mailConfigured())
        return failure('Enquiry service is not configured. Please try again later.', 503);
    try {
        await saveLead(lead);
    }
    catch {
        return failure('Your enquiry could not be saved. Please try again.', 500);
    }
    try {
        lead.delivery = await notify(lead) ? 'sent' : 'not-configured';
    }
    catch {
        lead.delivery = 'failed';
    }
    try {
        await saveLead(lead);
    }
    catch {
        console.error('Lead delivery status could not be persisted:', lead.id);
    }
    const message = lead.delivery === 'failed' ? 'Your enquiry was saved, but email notification failed. Reference: ' + lead.id : lead.delivery === 'not-configured' ? 'Development mode: enquiry saved locally; no email was sent.' : type === 'fitment' ? 'Your request was received. Our team must confirm fitment.' : 'Your enquiry was received. Thank you.';
    return NextResponse.json({ message, id: lead.id, delivery: lead.delivery }, { status: 201 });
}
