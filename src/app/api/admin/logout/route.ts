import { NextResponse } from 'next/server';
import { sameOrigin, failure } from '@/lib/security';
export async function POST(req: Request) {
    if (!sameOrigin(req))
        return failure('Invalid origin.', 403);
    const res = NextResponse.json({ message: 'Signed out.' });
    res.cookies.set('apex_admin', '', { path: '/', maxAge: 0, httpOnly: true, sameSite: 'strict' });
    return res;
}
