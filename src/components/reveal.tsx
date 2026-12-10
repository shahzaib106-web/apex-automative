'use client';
import { useEffect, useRef, type ReactNode, type CSSProperties } from 'react';

/**
 * Scroll-reveal animation. Content is only offset/faded when below the fold
 * (no flash, and nothing stays hidden if JS fails), then animates in with a
 * smooth ease as it enters the viewport. Variants: up, left, right, zoom.
 */
export function Reveal({ children, className = '', delay = 0, variant = 'up' }: {
    children: ReactNode;
    className?: string;
    delay?: number;
    variant?: 'up' | 'left' | 'right' | 'zoom';
}) {
    const ref = useRef<HTMLDivElement>(null);
    useEffect(() => {
        const el = ref.current;
        if (!el || !('IntersectionObserver' in window) || window.matchMedia('(prefers-reduced-motion: reduce)').matches)
            return;
        const rect = el.getBoundingClientRect();
        if (rect.top < window.innerHeight * 0.92 && rect.bottom > 0) {
            el.classList.add('reveal-visible');
            return;
        }
        el.classList.add('reveal-hidden');
        const observer = new IntersectionObserver(entries => {
            if (entries.some(entry => entry.isIntersecting)) {
                el.classList.remove('reveal-hidden');
                el.classList.add('reveal-visible');
                observer.disconnect();
            }
        }, { threshold: 0.12, rootMargin: '0px 0px -8% 0px' });
        observer.observe(el);
        return () => observer.disconnect();
    }, []);
    return (
        <div ref={ref} className={`reveal reveal-${variant} ${className}`} style={{ '--reveal-delay': `${delay}ms` } as CSSProperties}>
            {children}
        </div>
    );
}
