'use client';
import { useCallback, useEffect, useRef, useState } from 'react';
import Image from 'next/image';
import RotateRightIcon from '@mui/icons-material/RotateRight';

/**
 * Interactive 3D-style product viewer.
 * Drag (mouse or touch) to tilt/rotate the product in 3D perspective.
 * Products with several photos switch angle as you drag, like a turntable.
 * Single-photo products get a full 3D tilt with moving light/shadow.
 */
export function ProductViewer({ images, alt }: { images: string[]; alt: string }) {
    const [index, setIndex] = useState(0);
    const [tilt, setTilt] = useState({ x: 0, y: 0 });
    const [dragging, setDragging] = useState(false);
    const [interacted, setInteracted] = useState(false);
    const start = useRef<{ px: number; py: number; index: number } | null>(null);
    const frame = useRef<HTMLDivElement>(null);
    const reduced = useRef(false);

    useEffect(() => {
        reduced.current = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    }, []);

    // Gentle idle sway so the product feels three-dimensional before first touch.
    useEffect(() => {
        if (interacted || reduced.current) return;
        let raf = 0;
        const t0 = performance.now();
        const tick = (t: number) => {
            const s = (t - t0) / 1000;
            setTilt({ x: Math.sin(s * 0.9) * 3, y: Math.sin(s * 0.7) * 9 });
            raf = requestAnimationFrame(tick);
        };
        raf = requestAnimationFrame(tick);
        return () => cancelAnimationFrame(raf);
    }, [interacted]);

    const onPointerDown = (e: React.PointerEvent) => {
        (e.target as HTMLElement).setPointerCapture?.(e.pointerId);
        start.current = { px: e.clientX, py: e.clientY, index };
        setDragging(true);
        setInteracted(true);
    };
    const onPointerMove = (e: React.PointerEvent) => {
        if (!start.current || !frame.current) return;
        const rect = frame.current.getBoundingClientRect();
        const dx = e.clientX - start.current.px;
        const dy = e.clientY - start.current.py;
        // Turntable: every ~90px of horizontal drag moves to the next photo angle.
        if (images.length > 1) {
            const steps = Math.round(dx / 90);
            const next = ((start.current.index + steps) % images.length + images.length) % images.length;
            if (next !== index) setIndex(next);
        }
        const ry = Math.max(-32, Math.min(32, (dx / rect.width) * 70));
        const rx = Math.max(-20, Math.min(20, -(dy / rect.height) * 45));
        setTilt({ x: rx, y: ry });
    };
    const endDrag = useCallback(() => {
        start.current = null;
        setDragging(false);
        setTilt({ x: 0, y: 0 });
    }, []);
    const onKeyDown = (e: React.KeyboardEvent) => {
        if (images.length < 2) return;
        if (e.key === 'ArrowRight') { setInteracted(true); setIndex(i => (i + 1) % images.length); }
        if (e.key === 'ArrowLeft') { setInteracted(true); setIndex(i => (i - 1 + images.length) % images.length); }
    };

    const glareX = 50 + tilt.y * 1.6;
    const glareY = 50 - tilt.x * 1.8;
    return (
        <div>
            <div
                ref={frame}
                role="application"
                aria-label={`${alt}. Drag to rotate the product view${images.length > 1 ? `, ${images.length} angles available` : ''}.`}
                tabIndex={0}
                onPointerDown={onPointerDown}
                onPointerMove={onPointerMove}
                onPointerUp={endDrag}
                onPointerCancel={endDrag}
                onKeyDown={onKeyDown}
                className="product-viewer"
                style={{ cursor: dragging ? 'grabbing' : 'grab', touchAction: 'pan-y' }}
            >
                <div
                    className="product-viewer-stage"
                    style={{
                        transform: `perspective(1100px) rotateX(${tilt.x}deg) rotateY(${tilt.y}deg) scale(${dragging ? 1.04 : 1})`,
                        transition: dragging ? 'transform 60ms linear' : 'transform 650ms cubic-bezier(.16,1,.3,1)',
                    }}
                >
                    {images.map((src, i) => (
                        <Image
                            key={src}
                            src={src}
                            alt={i === index ? alt : ''}
                            aria-hidden={i !== index}
                            fill
                            sizes="(max-width: 767px) 100vw, 600px"
                            priority={i === 0}
                            draggable={false}
                            className="product-viewer-img"
                            style={{ opacity: i === index ? 1 : 0 }}
                        />
                    ))}
                    <div
                        aria-hidden="true"
                        className="product-viewer-glare"
                        style={{ background: `radial-gradient(circle at ${glareX}% ${glareY}%, rgba(255,255,255,.55), rgba(255,255,255,0) 55%)` }}
                    />
                </div>
                <div
                    aria-hidden="true"
                    className="product-viewer-shadow"
                    style={{ transform: `translateX(${tilt.y * -1.4}px) scaleX(${1 - Math.abs(tilt.y) / 160})`, opacity: 0.22 - Math.abs(tilt.x) / 220 }}
                />
                {!interacted && (
                    <span className="product-viewer-hint"><RotateRightIcon fontSize="small" /> Drag to rotate</span>
                )}
            </div>
            {images.length > 1 && (
                <div className="product-viewer-thumbs" role="tablist" aria-label="Product angles">
                    {images.map((src, i) => (
                        <button
                            key={src}
                            type="button"
                            role="tab"
                            aria-selected={i === index}
                            aria-label={`View angle ${i + 1} of ${images.length}`}
                            onClick={() => { setInteracted(true); setIndex(i); }}
                            className={`product-viewer-thumb ${i === index ? 'active' : ''}`}
                        >
                            <Image src={src} alt="" fill sizes="96px" className="object-contain" />
                        </button>
                    ))}
                </div>
            )}
        </div>
    );
}
