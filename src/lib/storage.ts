import 'server-only';
import { mkdir, readFile, writeFile, rename, readdir } from 'node:fs/promises';
import path from 'node:path';
import { randomUUID } from 'node:crypto';
import { initialProducts, type Product } from '@/data/catalog';
import { defaultPages, type PageCopy } from '@/data/pages';
const root = () => path.resolve(process.env.DATA_DIR || '.runtime');
async function readJson<T>(file: string, fallback: T): Promise<T> {
    try {
        return JSON.parse(await readFile(path.join(root(), file), 'utf8')) as T;
    }
    catch (error) {
        if ((error as NodeJS.ErrnoException).code === 'ENOENT')
            return fallback;
        throw error;
    }
}
async function saveJson(file: string, value: unknown) {
    const target = path.join(root(), file);
    await mkdir(path.dirname(target), { recursive: true, mode: 0o700 });
    const temp = target + '.' + randomUUID() + '.tmp';
    await writeFile(temp, JSON.stringify(value, null, 2), { mode: 0o600, flag: 'wx' });
    await rename(temp, target);
}
export const getProducts = () => readJson<Product[]>('products.json', initialProducts);
export const saveProducts = (products: Product[]) => saveJson('products.json', products);
export const getPages = () => readJson<Record<string, PageCopy>>('pages.json', defaultPages);
export const savePages = (pages: Record<string, PageCopy>) => saveJson('pages.json', pages);
export async function getPage(key: string) { const pages = await getPages(); return pages[key] || defaultPages[key]; }
export async function publishedProducts() { return (await getProducts()).filter(p => p.published); }
export type Lead = {
    id: string;
    type: 'contact' | 'quote' | 'fitment';
    createdAt: string;
    source: string;
    fields: Record<string, string | number>;
    delivery: 'pending' | 'sent' | 'not-configured' | 'failed';
    status: 'new' | 'reviewed' | 'closed';
};
export async function saveLead(lead: Lead) {
    if (!/^[\da-f-]{36}$/.test(lead.id))
        throw Error('Invalid lead ID');
    await saveJson(`leads/${lead.id}.json`, lead);
}
export async function listLeads(): Promise<Lead[]> {
    let names: string[];
    try {
        names = await readdir(path.join(root(), 'leads'));
    }
    catch (e) {
        if ((e as NodeJS.ErrnoException).code === 'ENOENT')
            return [];
        throw e;
    }
    const leads = await Promise.all(names.filter(n => /^[\da-f-]{36}\.json$/.test(n)).map(n => readJson<Lead | null>('leads/' + n, null)));
    return leads.filter((l): l is Lead => l !== null).sort((a, b) => b.createdAt.localeCompare(a.createdAt));
}
