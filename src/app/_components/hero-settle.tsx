'use client';

import type { ReactNode } from 'react';
import { useEffect, useRef } from 'react';
import { gsap } from '@/shared/lib/gsap';

type HeroSettleProps = {
    children: ReactNode;
    className?: string;
};

export function HeroSettle({ children, className }: HeroSettleProps) {
    const rootRef = useRef<HTMLDivElement | null>(null);

    useEffect(() => {
        if (!rootRef.current) return;
        const mm = gsap.matchMedia();
        mm.add('(prefers-reduced-motion: no-preference)', () => {
            const ctx = gsap.context(() => {
                gsap.from('[data-hero-settle]', {
                    y: 8,
                    duration: 0.36,
                    stagger: 0.05,
                    ease: 'power2.out',
                    clearProps: 'transform',
                });
            }, rootRef);
            return () => ctx.revert();
        });
        return () => mm.revert();
    }, []);

    return (
        <div ref={rootRef} className={className}>
            {children}
        </div>
    );
}
