'use client';

import type { ReactNode } from 'react';
import { useEffect, useRef } from 'react';
import { usePathname } from 'next/navigation';
import { ScrollSmoother, ScrollTrigger } from '@/shared/lib/gsap';

type ProvidersProps = {
    children: ReactNode;
};

export function Providers({ children }: ProvidersProps) {
    const pathname = usePathname();
    const prevPathnameRef = useRef(pathname);
    const smootherRef = useRef<ScrollSmoother | null>(null);

    useEffect(() => {
        const reduced = window.matchMedia(
            '(prefers-reduced-motion: reduce)'
        ).matches;
        if (reduced) return;

        smootherRef.current = ScrollSmoother.create({
            wrapper: '#smooth-wrapper',
            content: '#smooth-content',
            smooth: 1.05,
            effects: false,
            smoothTouch: 0,
        });

        return () => {
            smootherRef.current?.kill();
            smootherRef.current = null;
        };
    }, []);

    useEffect(() => {
        if (prevPathnameRef.current === pathname) return;
        prevPathnameRef.current = pathname;

        if (smootherRef.current) {
            smootherRef.current.scrollTop(0);
        } else {
            window.scrollTo({ top: 0, behavior: 'auto' });
        }
        const id = window.requestAnimationFrame(() => {
            ScrollTrigger.refresh();
        });
        return () => window.cancelAnimationFrame(id);
    }, [pathname]);

    return <>{children}</>;
}
