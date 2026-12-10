'use client';
import Link from 'next/link';
import { Button } from '@mui/material';
export function QuoteButton({ href = '/request-a-quote', children = 'Request a quote', outline = false }: {
    href?: string;
    children?: string;
    outline?: boolean;
}) {
    return <Button component={Link} href={href} variant={outline ? 'outlined' : 'contained'} endIcon={<span aria-hidden="true">{outline ? '→' : '↗'}</span>}>{children}</Button>;
}
