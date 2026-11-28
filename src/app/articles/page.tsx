import type { Metadata } from 'next';
import { FieldNotesList, getWritingEntries } from '@/modules/writing';

export const metadata: Metadata = {
    title: 'Field Notes',
    description:
        'Engineering notes on WebGL bundle discipline, typography systems, static Next.js architecture, and modern frontend tooling.',
};

export default function ArticlesPage() {
    const entries = getWritingEntries();

    return (
        <div className="bg-canvas">
            <section className="border-border-structural border-b">
                <div className="mx-auto w-full max-w-[85rem] px-4 py-12 sm:px-8 md:py-16">
                    <p className="font-technical text-ink-muted text-xs font-medium tracking-[0.09em] uppercase">
                        04 · FIELD NOTES (
                        {String(entries.length).padStart(2, '0')} ENTRIES)
                    </p>
                    <h1 className="text-ink-primary mt-3 font-sans text-[clamp(2rem,3.6vw,3.25rem)] leading-[1.08] font-semibold tracking-[-0.03em]">
                        Engineering notes and dispatches.
                    </h1>
                    <p className="text-ink-secondary mt-4 max-w-2xl text-[clamp(1.0625rem,1.25vw,1.2rem)] leading-[1.6]">
                        Concise technical write-ups covering bundle benchmarks,
                        typography constraints, and static-first delivery.
                    </p>
                </div>
            </section>

            <section>
                <div className="mx-auto w-full max-w-[85rem] px-4 py-12 sm:px-8">
                    <FieldNotesList entries={entries} />
                </div>
            </section>
        </div>
    );
}
