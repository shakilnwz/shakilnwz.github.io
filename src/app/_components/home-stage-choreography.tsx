'use client';

import type { ReactNode } from 'react';
import { useEffect, useRef } from 'react';
import { gsap } from '@/shared/lib/gsap';
import { type StageHandles, whenStageReady } from '@/shared/stage';

type HomeStageChoreographyProps = {
    children: ReactNode;
};

function bindDesktopStage(
    root: HTMLElement,
    { routeState, scrollState, ambientUniforms }: StageHandles
) {
    gsap.to(ambientUniforms.uScroll, {
        value: 0.85,
        ease: 'none',
        scrollTrigger: {
            trigger: root,
            start: 'top top',
            end: 'bottom bottom',
            scrub: 1,
        },
    });

    gsap.fromTo(
        routeState,
        { emerge: 0 },
        {
            emerge: 1,
            ease: 'none',
            immediateRender: false,
            scrollTrigger: {
                trigger: root,
                start: 'top 4%',
                end: 'top -38%',
                scrub: 0.3,
                invalidateOnRefresh: true,
            },
        }
    );

    gsap.to(scrollState, {
        blend: 1,
        ease: 'none',
        scrollTrigger: {
            trigger: root,
            start: 'top -8%',
            end: 'top -42%',
            scrub: 0.35,
        },
    });

    gsap.timeline({
        scrollTrigger: {
            trigger: root,
            start: 'top -14%',
            end: 'bottom bottom',
            scrub: 0.85,
            invalidateOnRefresh: true,
        },
    })
        .to(scrollState, {
            posX: -1.65,
            posY: 0.08,
            posZ: -1.1,
            scaleOffset: -0.02,
            rotOffsetY: 0.58,
            scatter: 0.45,
            solidOpacity: 0.56,
            wireframeOpacity: 0.6,
            particleOpacity: 0.92,
            topology: 0.35,
            harmonic: 0.65,
            vector: 0,
            frequency: 2.9,
            amplitude: 0.042,
            duration: 1,
            ease: 'power2.inOut',
        })
        .to(scrollState, {
            posX: -3.15,
            posY: 0.04,
            posZ: -1.15,
            scaleOffset: -0.06,
            rotOffsetY: 0.96,
            scatter: 0.06,
            solidOpacity: 0.62,
            wireframeOpacity: 0.72,
            particleOpacity: 0.72,
            topology: 1,
            harmonic: 0,
            vector: 0,
            frequency: 3.5,
            amplitude: 0.036,
            duration: 1,
            ease: 'power2.inOut',
        })
        .to(scrollState, {
            posX: -0.25,
            posY: -0.05,
            posZ: -1.25,
            scaleOffset: -0.04,
            rotOffsetY: -0.22,
            scatter: 0,
            solidOpacity: 0.66,
            wireframeOpacity: 0.34,
            particleOpacity: 0.52,
            topology: 0.25,
            harmonic: 0,
            vector: 0.75,
            frequency: 4.0,
            amplitude: 0.034,
            duration: 1,
            ease: 'power2.inOut',
        });
}

function bindMobileStage(
    root: HTMLElement,
    { routeState, scrollState, ambientUniforms }: StageHandles
) {
    gsap.fromTo(
        routeState,
        { emerge: 0 },
        {
            emerge: 1,
            ease: 'none',
            immediateRender: false,
            scrollTrigger: {
                trigger: root,
                start: 'top 5%',
                end: 'top -36%',
                scrub: 0.3,
                invalidateOnRefresh: true,
            },
        }
    );

    gsap.to(scrollState, {
        blend: 1,
        ease: 'none',
        scrollTrigger: {
            trigger: root,
            start: 'top -6%',
            end: 'top -42%',
            scrub: 0.35,
        },
    });

    gsap.to(ambientUniforms.uScroll, {
        value: 0.7,
        ease: 'none',
        scrollTrigger: {
            trigger: root,
            start: 'top top',
            end: 'bottom bottom',
            scrub: 1,
        },
    });
}

export function HomeStageChoreography({
    children,
}: HomeStageChoreographyProps) {
    const rootRef = useRef<HTMLDivElement>(null);

    useEffect(() => {
        const prefersReduced = window.matchMedia(
            '(prefers-reduced-motion: reduce)'
        ).matches;
        if (prefersReduced) return;

        let mm: gsap.MatchMedia | null = null;
        const cancelReady = whenStageReady((handles) => {
            const root = rootRef.current;
            if (!root) return;

            mm = gsap.matchMedia();
            mm.add('(min-width: 1024px)', () =>
                bindDesktopStage(root, handles)
            );
            mm.add('(max-width: 1023px)', () => bindMobileStage(root, handles));
        });

        return () => {
            cancelReady();
            mm?.revert();
        };
    }, []);

    return (
        <div ref={rootRef} className="relative">
            {children}
        </div>
    );
}
