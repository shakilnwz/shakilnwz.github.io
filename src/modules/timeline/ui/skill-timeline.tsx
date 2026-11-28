'use client';

import { type KeyboardEvent, useRef, useState } from 'react';
import Image from 'next/image';
import type { Milestone } from '@/modules/timeline/schemas';
import { BaseButton } from '@/shared/ui';
import { MILESTONE_ICONS } from './milestone-icons';

type SkillTimelineProps = {
    milestones: readonly Milestone[];
};

function getNextMilestoneIndex(
    key: string,
    index: number,
    length: number
): number | null {
    const last = length - 1;
    if (key === 'ArrowRight' || key === 'ArrowDown') {
        return index === last ? 0 : index + 1;
    }
    if (key === 'ArrowLeft' || key === 'ArrowUp') {
        return index === 0 ? last : index - 1;
    }
    if (key === 'Home') return 0;
    if (key === 'End') return last;
    return null;
}

function formatStepNumber(index: number): string {
    return String(index + 1).padStart(2, '0');
}

export function SkillTimeline({ milestones }: SkillTimelineProps) {
    const [activeIndex, setActiveIndex] = useState(0);
    const tabRefs = useRef<Array<HTMLButtonElement | null>>([]);
    const active = milestones[activeIndex] ?? milestones[0];

    if (!active) {
        return null;
    }

    const total = milestones.length;
    const progressPercent = Math.round(((activeIndex + 1) / total) * 100);
    const activeIcon = MILESTONE_ICONS[active.name];

    const stepPrevious = () => {
        setActiveIndex((prev) => (prev === 0 ? total - 1 : prev - 1));
    };

    const stepNext = () => {
        setActiveIndex((prev) => (prev === total - 1 ? 0 : prev + 1));
    };

    const handleTabKeyDown = (
        event: KeyboardEvent<HTMLButtonElement>,
        index: number
    ) => {
        const nextIndex = getNextMilestoneIndex(event.key, index, total);
        if (nextIndex === null) return;
        event.preventDefault();
        setActiveIndex(nextIndex);
        tabRefs.current[nextIndex]?.focus();
    };

    return (
        <div
            data-testid="skill-timeline"
            className="grid grid-cols-1 gap-6 lg:grid-cols-12"
        >
            <div
                role="tabpanel"
                aria-labelledby={`milestone-tab-${active.name}`}
                className="glass-panel-strong flex flex-col justify-between gap-6 rounded-2xl p-6 sm:p-8 lg:col-span-5"
            >
                <div className="space-y-5">
                    <div className="flex items-center gap-4">
                        <div className="flex h-12 w-12 shrink-0 items-center justify-center rounded-xl border border-white/[0.12] bg-white/[0.06]">
                            <Image
                                src={activeIcon}
                                alt={`${active.title} icon`}
                                width={28}
                                height={28}
                                className="h-7 w-7 object-contain"
                            />
                        </div>
                        <div className="min-w-0">
                            <p className="text-ink-muted font-mono text-[11px]">
                                STEP {formatStepNumber(activeIndex)} |{' '}
                                {active.date}
                            </p>
                            <h3 className="font-sans text-xl leading-snug font-semibold tracking-tight text-white sm:text-2xl">
                                {active.title}
                            </h3>
                        </div>
                    </div>

                    <p className="text-ink-muted text-sm leading-relaxed sm:text-base">
                        {active.summary}
                    </p>
                </div>

                <div className="space-y-4 pt-2">
                    <div className="text-ink-muted flex items-center justify-between font-mono text-[11px]">
                        <span>Feb 2023</span>
                        <span>Present</span>
                    </div>
                    <div
                        role="progressbar"
                        aria-label="Timeline progress"
                        aria-valuemin={0}
                        aria-valuemax={100}
                        aria-valuenow={progressPercent}
                        className="h-1.5 w-full overflow-hidden rounded-full bg-white/[0.08]"
                    >
                        <div
                            className="from-brand-primary to-brand-y h-full rounded-full bg-gradient-to-r transition-[width] duration-300 ease-out motion-reduce:transition-none"
                            style={{ width: `${progressPercent}%` }}
                        />
                    </div>

                    <div className="flex items-center justify-between gap-3 pt-1">
                        <BaseButton
                            variant="glass"
                            onClick={stepPrevious}
                            aria-label="Previous milestone"
                        >
                            Previous
                        </BaseButton>
                        <BaseButton
                            variant="glass"
                            onClick={stepNext}
                            aria-label="Next milestone"
                        >
                            Next
                        </BaseButton>
                    </div>
                </div>
            </div>

            <div className="glass-panel flex flex-col justify-between gap-4 rounded-2xl p-4 sm:p-6 lg:col-span-7">
                <div
                    role="tablist"
                    aria-label="Chronological skill milestones"
                    className="grid grid-cols-1 gap-2.5 sm:grid-cols-3"
                >
                    {milestones.map((item, index) => {
                        const selected = index === activeIndex;
                        const icon = MILESTONE_ICONS[item.name];
                        return (
                            <button
                                key={item.name}
                                ref={(el) => {
                                    tabRefs.current[index] = el;
                                }}
                                id={`milestone-tab-${item.name}`}
                                type="button"
                                role="tab"
                                aria-selected={selected}
                                tabIndex={selected ? 0 : -1}
                                onClick={() => setActiveIndex(index)}
                                onKeyDown={(event) =>
                                    handleTabKeyDown(event, index)
                                }
                                className={`group relative flex cursor-pointer items-center justify-between gap-3 rounded-xl p-3.5 text-left transition-colors duration-150 motion-reduce:transition-none sm:flex-col sm:items-start ${
                                    selected
                                        ? 'after:border-brand-y border border-white/[0.22] bg-white/[0.15] text-white backdrop-blur-xl after:absolute after:inset-x-3 after:bottom-0 after:border-b-2'
                                        : 'text-ink-muted border border-transparent bg-white/[0.03] hover:bg-white/[0.08] hover:text-white'
                                }`}
                            >
                                <div className="flex w-full items-center justify-between gap-2">
                                    <Image
                                        src={icon}
                                        alt=""
                                        aria-hidden="true"
                                        width={24}
                                        height={24}
                                        className="h-6 w-6 shrink-0 object-contain transition-transform duration-150 group-hover:scale-110 motion-reduce:transition-none motion-reduce:group-hover:scale-100"
                                    />
                                    <span
                                        className={`font-mono text-[10px] ${
                                            selected
                                                ? 'text-brand-y'
                                                : 'text-ink-muted/75'
                                        }`}
                                    >
                                        {formatStepNumber(index)}
                                    </span>
                                </div>

                                <div className="w-full min-w-0 space-y-0.5">
                                    <p className="font-sans text-[13px] leading-snug font-medium text-white">
                                        {item.title}
                                    </p>
                                    <p className="text-ink-muted truncate font-mono text-[11px]">
                                        {item.date}
                                    </p>
                                </div>
                            </button>
                        );
                    })}
                </div>

                <div className="text-ink-muted flex items-center justify-between pt-2 font-mono text-[11px]">
                    <span>Select any milestone to inspect</span>
                    <span className="text-white/75">{total} Milestones</span>
                </div>
            </div>
        </div>
    );
}
