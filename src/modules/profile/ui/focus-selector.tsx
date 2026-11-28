'use client';

import { type KeyboardEvent, useRef, useState } from 'react';
import type { FocusTrack } from '@/modules/profile/schemas';
import { triggerFieldPulse } from '@/shared/stage';

type FocusSelectorProps = {
    tracks: readonly FocusTrack[];
};

function getNextTabIndex(
    key: string,
    index: number,
    length: number
): number | null {
    const lastIndex = length - 1;
    if (key === 'ArrowRight' || key === 'ArrowDown') {
        return index === lastIndex ? 0 : index + 1;
    }
    if (key === 'ArrowLeft' || key === 'ArrowUp') {
        return index === 0 ? lastIndex : index - 1;
    }
    if (key === 'Home') return 0;
    if (key === 'End') return lastIndex;
    return null;
}

export function FocusSelector({ tracks }: FocusSelectorProps) {
    const [activeIndex, setActiveIndex] = useState(0);
    const tabRefs = useRef<Array<HTMLButtonElement | null>>([]);
    const activeTrack = tracks[activeIndex] ?? tracks[0];

    if (!activeTrack) {
        return null;
    }

    const selectTrack = (index: number) => {
        const nextTrack = tracks[index];
        if (!nextTrack) return;
        setActiveIndex(index);
        triggerFieldPulse(nextTrack.pulseOrigin[0], nextTrack.pulseOrigin[1]);
    };

    const handleKeyDown = (
        event: KeyboardEvent<HTMLButtonElement>,
        index: number
    ) => {
        const nextIndex = getNextTabIndex(event.key, index, tracks.length);
        if (nextIndex === null) return;
        event.preventDefault();
        selectTrack(nextIndex);
        tabRefs.current[nextIndex]?.focus();
    };

    const activeTabId = `focus-tab-${activeTrack.id}`;

    return (
        <div className="glass-panel-strong rounded-2xl p-5 sm:p-6">
            <div
                role="tablist"
                aria-label="Engineering focus"
                className="flex items-center gap-2 overflow-x-auto border-b border-white/[0.08] pb-3"
            >
                {tracks.map((track, index) => {
                    const selected = track.id === activeTrack.id;
                    return (
                        <button
                            key={track.id}
                            ref={(el) => {
                                tabRefs.current[index] = el;
                            }}
                            id={`focus-tab-${track.id}`}
                            type="button"
                            role="tab"
                            aria-selected={selected}
                            tabIndex={selected ? 0 : -1}
                            onClick={() => selectTrack(index)}
                            onKeyDown={(event) => handleKeyDown(event, index)}
                            className={`relative shrink-0 cursor-pointer rounded-full px-3.5 py-1.5 font-mono text-xs transition-colors duration-150 ${
                                selected
                                    ? 'after:border-brand-y bg-white/[0.15] text-white after:absolute after:inset-x-3 after:-bottom-3 after:border-b-2'
                                    : 'text-ink-muted hover:bg-white/[0.07] hover:text-white'
                            }`}
                        >
                            {track.label}
                        </button>
                    );
                })}
            </div>

            <div
                role="tabpanel"
                aria-labelledby={activeTabId}
                tabIndex={0}
                className="pt-4 focus:outline-none"
            >
                <p className="font-sans text-base font-medium text-white sm:text-lg">
                    {activeTrack.headline}
                </p>
                <ul className="text-ink-muted mt-3 space-y-2 text-sm">
                    {activeTrack.highlights.map((item) => (
                        <li key={item} className="flex items-start gap-2.5">
                            <span
                                aria-hidden="true"
                                className="bg-brand-y mt-2 h-1.5 w-1.5 shrink-0 rounded-full"
                            />
                            <span>{item}</span>
                        </li>
                    ))}
                </ul>
            </div>
        </div>
    );
}
