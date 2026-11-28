'use client';

import { useEffect, useRef, useState } from 'react';
import { cn } from '@/shared/lib/cn';
import { useReducedMotion } from '@/shared/lib/use-reduced-motion';
import { HARMONIC_PRESETS, type HarmonicPresetId } from './harmonic.config';
import { HarmonicEngine } from './HarmonicEngine';
import { HarmonicStaticFallback } from './HarmonicStaticFallback';

export function HarmonicStage() {
    const reducedMotion = useReducedMotion();
    const containerRef = useRef<HTMLDivElement | null>(null);
    const engineRef = useRef<HarmonicEngine | null>(null);

    const [preset, setPreset] = useState<HarmonicPresetId>('wave');
    const [paused, setPaused] = useState(false);
    const [webglUnavailable, setWebglUnavailable] = useState(false);

    useEffect(() => {
        if (reducedMotion || !containerRef.current) return;

        const host = containerRef.current;
        const engine = new HarmonicEngine();
        const mounted = engine.mount(host, preset);

        if (!mounted) {
            engine.dispose();
            setWebglUnavailable(true);
            return;
        }

        engineRef.current = engine;

        const resizeObserver = new ResizeObserver((entries) => {
            const box = entries[0]?.contentRect;
            if (box) engine.resize(box.width, box.height);
        });
        resizeObserver.observe(host);

        const intersectionObserver = new IntersectionObserver(
            (entries) => {
                const visible = entries[0]?.isIntersecting ?? true;
                engine.setInViewport(visible);
            },
            { threshold: 0.05 }
        );
        intersectionObserver.observe(host);

        return () => {
            resizeObserver.disconnect();
            intersectionObserver.disconnect();
            engine.dispose();
            engineRef.current = null;
        };
        // Intentionally mount WebGL once per reducedMotion state; preset/pause updates happen via engine methods.
        // eslint-disable-next-line react-hooks/exhaustive-deps
    }, [reducedMotion]);

    const handlePresetChange = (nextPreset: HarmonicPresetId) => {
        setPreset(nextPreset);
        engineRef.current?.setPreset(nextPreset);
    };

    const handleTogglePause = () => {
        setPaused((prev) => {
            const next = !prev;
            engineRef.current?.setPaused(next);
            return next;
        });
    };

    if (reducedMotion || webglUnavailable) {
        return (
            <HarmonicStaticFallback
                preset={preset}
                statusLabel={
                    reducedMotion ? 'REDUCED MOTION' : 'WEBGL FALLBACK'
                }
            />
        );
    }

    return (
        <div
            data-testid="harmonic-stage"
            className="bg-canvas flex h-full min-h-[340px] flex-col justify-between lg:min-h-[520px]"
        >
            <div className="border-border-structural flex items-center justify-between border-b px-4 py-2.5">
                <span className="font-technical text-ink-muted text-[11px] font-medium tracking-[0.09em] uppercase">
                    HARMONIC FIELD · GLSL
                </span>
                <span className="font-technical text-ink-muted text-[11px] font-medium tracking-[0.09em] uppercase">
                    {paused ? 'PAUSED' : 'ACTIVE'}
                </span>
            </div>

            <div
                ref={containerRef}
                role="img"
                aria-label="Interactive procedural standing-wave interference contour field"
                onPointerMove={(event) => {
                    const rect = event.currentTarget.getBoundingClientRect();
                    if (rect.width <= 0 || rect.height <= 0) return;
                    const x =
                        ((event.clientX - rect.left) / rect.width) * 2 - 1;
                    const y = -(
                        ((event.clientY - rect.top) / rect.height) * 2 -
                        1
                    );
                    engineRef.current?.setPointer(x, y);
                }}
                onClick={(event) => {
                    const rect = event.currentTarget.getBoundingClientRect();
                    if (rect.width <= 0 || rect.height <= 0) return;
                    const x =
                        ((event.clientX - rect.left) / rect.width) * 2 - 1;
                    const y = -(
                        ((event.clientY - rect.top) / rect.height) * 2 -
                        1
                    );
                    engineRef.current?.triggerPulse(x, y);
                }}
                className="relative flex-1 cursor-crosshair touch-pan-y"
            />

            <div className="border-border-structural bg-elevated flex h-9 items-center justify-between border-t px-2 sm:px-3">
                <div
                    role="group"
                    aria-label="Harmonic field presets"
                    className="flex items-center gap-1"
                >
                    {HARMONIC_PRESETS.map((item) => {
                        const selected = preset === item.id;
                        return (
                            <button
                                key={item.id}
                                type="button"
                                aria-pressed={selected}
                                onClick={() => handlePresetChange(item.id)}
                                className={cn(
                                    'font-technical rounded-[2px] px-2 py-1 text-[11px] font-medium tracking-[0.06em] uppercase transition-colors',
                                    selected
                                        ? 'bg-ink-primary text-elevated'
                                        : 'text-ink-secondary hover:bg-recessed hover:text-ink-primary'
                                )}
                            >
                                {item.code}
                            </button>
                        );
                    })}
                </div>

                <button
                    type="button"
                    aria-pressed={paused}
                    onClick={handleTogglePause}
                    className="font-technical border-border-strong text-ink-primary hover:border-ink-primary rounded-[2px] border px-2 py-1 text-[11px] font-medium tracking-[0.06em] uppercase transition-colors"
                >
                    {paused ? 'PLAY' : 'PAUSE'}
                </button>
            </div>
        </div>
    );
}
