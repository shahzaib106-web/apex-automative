import { z } from 'zod';
import { NextResponse } from 'next/server';
import { authorized, sameOrigin, smallJson, failure } from '@/lib/security';
import { productSchema, pageSchema } from '@/lib/validation';
import { saveProducts, savePages } from '@/lib/storage';
import { defaultPages } from '@/data/pages';
import { access } from 'node:fs/promises';
import path from 'node:path';
const schema = z.object({ products: z.array(productSchema).max(300), pages: z.record(pageSchema) });
export async function PUT(req: Request) {
    if (!sameOrigin(req) || !await authorized())
        return failure('Unauthorized.', 403);
    let raw: unknown;
    try {
        raw = await smallJson(req, 1000000);
    }
    catch {
        return failure('Invalid content.');
    }
    const parsed = schema.safeParse(raw);
    if (!parsed.success)
        return failure(parsed.error.issues.map(i => `${i.path.join('.')}: ${i.message}`).join('; '), 422);
    const { products, pages } = parsed.data;
    if (new Set(products.map(p => p.slug)).size !== products.length)
        return failure('Product slugs must be unique.', 422);
    if (Object.keys(defaultPages).some(k => !pages[k]) || Object.keys(pages).some(k => !defaultPages[k]))
        return failure('All eight page keys must be present.', 422);
    try {
        for (const image of [...products.flatMap(p => [p.image, ...(p.images || [])]), ...Object.values(pages).flatMap(p => p.image ? [p.image] : [])])
            await access(path.join(process.cwd(), 'public', image.slice(1)));
    }
    catch {
        return failure('An image does not exist in public/images.', 422);
    }
    try {
        await saveProducts(products);
        await savePages(pages);
    }
    catch {
        return failure('Unable to save content.', 500);
    }
    return NextResponse.json({ message: 'Content saved.' });
}
