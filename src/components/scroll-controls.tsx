'use client';
import { useEffect, useRef, useState } from 'react';
import { usePathname } from 'next/navigation';
import KeyboardArrowUpIcon from '@mui/icons-material/KeyboardArrowUp';
export function ScrollControls() {
    const bar = useRef<HTMLDivElement>(null);
    const [visible, setVisible] = useState(false);
    const pathname = usePathname();
    useEffect(() => {
        const update = () => {
            const max = document.documentElement.scrollHeight - innerHeight;
            if (bar.current)
                bar.current.style.transform = `scaleX(${max > 0 ? Math.min(1, Math.max(0, scrollY / max)) : 0})`;
            setVisible(scrollY > 350);
        };
        update();
        window.addEventListener('scroll', update, { passive: true });
        window.addEventListener('resize', update);
        return () => { window.removeEventListener('scroll', update); window.removeEventListener('resize', update); };
    }, [pathname]);
    return <><div className="scroll-progress" ref={bar} aria-hidden="true"/><button type="button" className={`back-top ${visible ? 'visible' : ''}`} aria-label="Back to top" onClick={() => window.scrollTo({ top: 0, behavior: window.matchMedia('(prefers-reduced-motion: reduce)').matches ? 'instant' : 'smooth' })}><KeyboardArrowUpIcon /></button></>;
}
