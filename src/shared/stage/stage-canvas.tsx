'use client';

import { useEffect, useRef } from 'react';
import dynamic from 'next/dynamic';
import { usePathname } from 'next/navigation';
import { transitionStageToRoute } from './stage-store';

const DynamicStageRenderer = dynamic(
    () => import('./stage-canvas-three').then((mod) => mod.StageCanvasThree),
    { ssr: false }
);

export function StageCanvas() {
    const pathname = usePathname() ?? '/';
    const prevPathRef = useRef(pathname);

    useEffect(() => {
        if (prevPathRef.current !== pathname) {
            prevPathRef.current = pathname;
            transitionStageToRoute(pathname);
        }
    }, [pathname]);

    return (
        <div
            className="pointer-events-none fixed inset-0 z-[5] overflow-hidden print:hidden"
            aria-hidden="true"
        >
            <div
                className="absolute inset-0"
                style={{
                    background:
                        'radial-gradient(58% 44% at 72% 30%, rgba(14, 47, 115, 0.16) 0%, rgba(114, 135, 253, 0.05) 42%, rgba(0, 0, 0, 0) 76%)',
                }}
            />
            <DynamicStageRenderer initialPath={pathname} />
        </div>
    );
}
