import 'server-only';
import { createHmac, timingSafeEqual, randomBytes } from 'node:crypto';
import { cookies } from 'next/headers';
import { NextResponse } from 'next/server';
const counters = new Map<string, {
    count: number;
    until: number;
}>();
export function rateLimit(key: string, max = 8, windowMs = 60000) {
    const now = Date.now();
    for (const [k, v] of counters)
        if (v.until <= now)
            counters.delete(k);
    const existing = counters.get(key);
    if (existing) {
        if (existing.count >= max)
            return false;
        existing.count++;
    }
    else {
        if (counters.size >= 10000)
            return false;
        counters.set(key, { count: 1, until: now + windowMs });
    }
    return true;
}
export function clientKey(req: Request) {
    return process.env.TRUST_PROXY === 'true' ? (req.headers.get('x-real-ip') || 'unknown') : 'shared';
}
export function sameOrigin(req: Request) {
    try {
        return new URL(req.headers.get('origin') || '').origin === new URL(process.env.SITE_URL || req.url).origin;
    }
    catch {
        return false;
    }
}
export function equal(a: string, b: string) { const x = Buffer.from(a), y = Buffer.from(b); return x.length === y.length && timingSafeEqual(x, y); }
export function adminEnabled() { return Boolean(process.env.ADMIN_PASSWORD && process.env.ADMIN_PASSWORD.length >= 12 && process.env.ADMIN_SESSION_SECRET && process.env.ADMIN_SESSION_SECRET.length >= 32); }
const sign = (s: string) => createHmac('sha256', process.env.ADMIN_SESSION_SECRET || '').update(s).digest('hex');
export function newSession() { const data = `${Date.now() + 8 * 60 * 60 * 1000}.${randomBytes(16).toString('hex')}`; return `${data}.${sign(data)}`; }
export async function authorized() {
    if (!adminEnabled())
        return false;
    const token = (await cookies()).get('apex_admin')?.value || '';
    const [expires, nonce, signature, ...rest] = token.split('.');
    return !rest.length && Boolean(nonce && signature && Number(expires) > Date.now() && equal(signature, sign(`${expires}.${nonce}`)));
}
export function failure(message: string, status = 400) { return NextResponse.json({ message }, { status }); }
export async function smallJson(req: Request, limit = 24000): Promise<unknown> {
    const contentType = req.headers.get('content-type') || '';
    if (!contentType.includes('application/json'))
        throw Error('Expected JSON');
    const reader = req.body?.getReader();
    if (!reader)
        throw Error('Missing body');
    let size = 0;
    const chunks: Uint8Array[] = [];
    while (true) {
        const { done, value } = await reader.read();
        if (done)
            break;
        size += value.byteLength;
        if (size > limit) {
            await reader.cancel();
            throw Error('Request too large');
        }
        chunks.push(value);
    }
    return JSON.parse(Buffer.concat(chunks).toString('utf8'));
}
