'use client';
import { useEffect, useRef, type ReactNode, type CSSProperties } from 'react';
export function Reveal({ children, className = '', delay = 0 }: {
    children: ReactNode;
    className?: string;
    delay?: number;
}) {
    const ref = useRef<HTMLDivElement>(null);
    useEffect(() => {
        const el = ref.current;
        if (!el || !('IntersectionObserver' in window) || window.matchMedia('(prefers-reduced-motion: reduce)').matches || el.getBoundingClientRect().top < window.innerHeight * .85)
            return;
        // Keep content visible if JavaScript or observation fails.
        const observer = new IntersectionObserver(entries => {
            if (entries.some(entry => entry.isIntersecting)) {
                el.classList.add('v3-reveal');
                observer.disconnect();
            }
        }, { threshold: .08 });
        observer.observe(el);
        return () => { observer.disconnect(); el.classList.remove('v3-reveal'); };
    }, []);
    return <div ref={ref} className={className} style={{ '--reveal-delay': `${delay}ms` } as CSSProperties}>{children}</div>;
}
