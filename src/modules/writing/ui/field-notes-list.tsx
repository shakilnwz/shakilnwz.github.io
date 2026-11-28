import type { Route } from 'next';
import Link from 'next/link';
import { sanitizeExternalHref } from '@/shared/lib/urls';
import type { WritingEntry } from '../schemas';

type FieldNotesListProps = {
    entries: readonly WritingEntry[];
};

export function FieldNotesList({ entries }: FieldNotesListProps) {
    return (
        <div className="border-border-structural bg-elevated divide-y divide-[color:var(--border-structural)] border">
            {entries.map((entry) => {
                if (entry.kind === 'note') {
                    const href = `/articles/${entry.slug}` as Route;
                    return (
                        <Link
                            key={entry.id}
                            href={href}
                            className="hover:bg-recessed grid grid-cols-1 items-baseline gap-3 px-5 py-5 transition-colors md:grid-cols-12"
                        >
                            <span className="font-technical text-ink-muted text-xs font-medium tracking-[0.08em] uppercase md:col-span-2">
                                {entry.date}
                            </span>
                            <div className="md:col-span-6">
                                <h2 className="text-ink-primary font-sans text-lg font-medium tracking-[-0.015em]">
                                    {entry.title}
                                </h2>
                                <p className="text-ink-secondary mt-1 text-sm">
                                    {entry.summary}
                                </p>
                            </div>
                            <span className="font-technical text-ink-muted text-xs uppercase md:col-span-2">
                                {entry.topic}
                            </span>
                            <span className="font-technical text-signal text-xs font-medium tracking-[0.06em] uppercase md:col-span-2 md:text-right">
                                {entry.readTime} →
                            </span>
                        </Link>
                    );
                }

                const externalHref = sanitizeExternalHref(entry.link);
                return (
                    <div
                        key={entry.id}
                        className="grid grid-cols-1 items-baseline gap-3 px-5 py-5 md:grid-cols-12"
                    >
                        <span className="font-technical text-ink-muted text-xs font-medium tracking-[0.08em] uppercase md:col-span-2">
                            {entry.date}
                        </span>
                        <div className="md:col-span-6">
                            <h2 className="text-ink-primary font-sans text-lg font-medium tracking-[-0.015em]">
                                {entry.title}
                            </h2>
                            <p className="text-ink-secondary mt-1 text-sm">
                                {entry.summary}
                            </p>
                        </div>
                        <span className="font-technical text-ink-muted text-xs uppercase md:col-span-2">
                            {entry.topic}
                        </span>
                        <div className="md:col-span-2 md:text-right">
                            {externalHref ? (
                                <a
                                    href={externalHref}
                                    target="_blank"
                                    rel="noopener noreferrer"
                                    className="font-technical text-ink-primary hover:text-signal inline-flex items-center gap-1 text-xs font-medium tracking-[0.06em] uppercase underline decoration-[color:var(--border-strong)] underline-offset-4 transition-colors"
                                >
                                    {entry.sourceLabel} ↗
                                </a>
                            ) : null}
                        </div>
                    </div>
                );
            })}
        </div>
    );
}
