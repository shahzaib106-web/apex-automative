import { NextResponse } from 'next/server';
import { adminEnabled, equal, newSession, sameOrigin, rateLimit, clientKey, smallJson, failure } from '@/lib/security';
export async function POST(req: Request) {
    if (!sameOrigin(req))
        return failure('Invalid origin.', 403);
    if (!adminEnabled())
        return failure('Administration is not configured.', 503);
    if (!rateLimit('login:' + clientKey(req), 5, 300000))
        return failure('Too many attempts.', 429);
    let body: unknown;
    try {
        body = await smallJson(req, 2000);
    }
    catch {
        return failure('Invalid request.');
    }
    if (!body || typeof body !== 'object' || !('password' in body) || typeof body.password !== 'string' || !equal(body.password, process.env.ADMIN_PASSWORD!))
        return failure('Invalid credentials.', 401);
    const res = NextResponse.json({ message: 'Signed in.' });
    res.cookies.set('apex_admin', newSession(), { httpOnly: true, sameSite: 'strict', secure: process.env.SITE_URL?.startsWith('https://') === true, path: '/', maxAge: 28800 });
    return res;
}
