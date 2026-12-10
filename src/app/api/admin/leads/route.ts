import { NextResponse } from 'next/server';
import { authorized, sameOrigin, smallJson, failure } from '@/lib/security';
import { listLeads, saveLead } from '@/lib/storage';
function csv(value: unknown) {
    let s = String(value ?? '');
    if (/^[\s]*[=+\-@\t\r]/.test(s))
        s = "'" + s;
    return '"' + s.replace(/"/g, '""') + '"';
}
export async function GET() {
    if (!await authorized())
        return failure('Unauthorized.', 403);
    const leads = await listLeads();
    const rows = [['ID', 'Type', 'Date', 'Source', 'Status', 'Delivery', 'Fields'], ...leads.map(l => [l.id, l.type, l.createdAt, l.source, l.status, l.delivery, JSON.stringify(l.fields)])];
    return new Response(rows.map(r => r.map(csv).join(',')).join('\r\n'), { headers: { 'Content-Type': 'text/csv; charset=utf-8', 'Content-Disposition': 'attachment; filename="apex-enquiries.csv"', 'Cache-Control': 'no-store' } });
}
export async function PATCH(req: Request) {
    if (!sameOrigin(req) || !await authorized())
        return failure('Unauthorized.', 403);
    let raw: unknown;
    try {
        raw = await smallJson(req, 2000);
    }
    catch {
        return failure('Invalid request.');
    }
    if (!raw || typeof raw !== 'object' || !('id' in raw) || !('status' in raw) || typeof raw.id !== 'string' || (raw.status !== 'new' && raw.status !== 'reviewed' && raw.status !== 'closed'))
        return failure('Invalid status.');
    const lead = (await listLeads()).find(l => l.id === raw.id);
    if (!lead)
        return failure('Not found.', 404);
    await saveLead({ ...lead, status: raw.status });
    return NextResponse.json({ message: 'Status updated.' });
}
