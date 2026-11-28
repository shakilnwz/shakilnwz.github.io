'use client';

import { useState } from 'react';
import { cn } from '@/shared/lib/cn';
import { sanitizeExternalHref } from '@/shared/lib/urls';
import {
    type ArchiveProject,
    PROJECT_DISCIPLINES,
    type ProjectDiscipline,
} from '../schemas';

type ArchiveLedgerProps = {
    entries: readonly ArchiveProject[];
};

function countForDiscipline(
    entries: readonly ArchiveProject[],
    discipline: ProjectDiscipline
): number {
    if (discipline === 'All') return entries.length;
    return entries.filter((entry) => entry.discipline === discipline).length;
}

export function ArchiveLedger({ entries }: ArchiveLedgerProps) {
    const [activeDiscipline, setActiveDiscipline] =
        useState<ProjectDiscipline>('All');

    const visibleEntries =
        activeDiscipline === 'All'
            ? entries
            : entries.filter((entry) => entry.discipline === activeDiscipline);

    return (
        <div>
            <div
                role="group"
                aria-label="Filter production archive by discipline"
                className="flex flex-wrap gap-2"
            >
                {PROJECT_DISCIPLINES.map((discipline) => {
                    const selected = activeDiscipline === discipline;
                    const count = countForDiscipline(entries, discipline);
                    return (
                        <button
                            key={discipline}
                            type="button"
                            aria-pressed={selected}
                            onClick={() => setActiveDiscipline(discipline)}
                            className={cn(
                                'font-technical inline-flex items-center gap-2 rounded-[2px] border px-3 py-1.5 text-xs font-medium tracking-[0.04em] transition-colors',
                                selected
                                    ? 'border-ink-primary bg-ink-primary text-elevated'
                                    : 'border-border-strong bg-elevated text-ink-secondary hover:border-ink-primary hover:text-ink-primary'
                            )}
                        >
                            <span>{discipline}</span>
                            <span
                                className={cn(
                                    'text-[11px]',
                                    selected
                                        ? 'text-recessed'
                                        : 'text-ink-muted'
                                )}
                            >
                                {String(count).padStart(2, '0')}
                            </span>
                        </button>
                    );
                })}
            </div>

            {visibleEntries.length === 0 ? (
                <div className="border-border-structural bg-elevated mt-6 border p-6">
                    <p className="text-ink-secondary text-sm">
                        No secondary archive rows under {activeDiscipline}. See
                        Tier 1 Flagship Dossiers above for work in this
                        discipline.
                    </p>
                </div>
            ) : (
                <div className="border-border-structural bg-elevated mt-6 divide-y divide-[color:var(--border-structural)] border">
                    {visibleEntries.map((entry) => {
                        const safeHref = sanitizeExternalHref(entry.link);
                        return (
                            <div
                                key={entry.id}
                                className="grid grid-cols-1 items-start gap-4 px-5 py-4 md:grid-cols-12 md:items-center"
                            >
                                <div className="font-technical text-ink-muted text-xs font-medium tracking-[0.08em] uppercase md:col-span-1">
                                    {entry.year}
                                </div>
                                <div className="md:col-span-5">
                                    <h3 className="text-ink-primary font-sans text-base font-medium">
                                        {entry.title}
                                    </h3>
                                    <p className="text-ink-secondary mt-0.5 text-sm">
                                        {entry.takeaway}
                                    </p>
                                </div>
                                <div className="font-technical text-ink-muted text-xs uppercase md:col-span-2">
                                    {entry.discipline}
                                </div>
                                <div className="flex flex-wrap gap-1.5 md:col-span-2">
                                    {entry.stack.map((tag) => (
                                        <span key={tag} className="code-chip">
                                            {tag}
                                        </span>
                                    ))}
                                </div>
                                <div className="md:col-span-2 md:text-right">
                                    {safeHref ? (
                                        <a
                                            href={safeHref}
                                            target="_blank"
                                            rel="noopener noreferrer"
                                            className="font-technical text-ink-primary hover:text-signal inline-flex items-center gap-1 text-xs font-medium tracking-[0.06em] uppercase underline decoration-[color:var(--border-strong)] underline-offset-4 transition-colors"
                                        >
                                            Live Link ↗
                                        </a>
                                    ) : null}
                                </div>
                            </div>
                        );
                    })}
                </div>
            )}
        </div>
    );
}
