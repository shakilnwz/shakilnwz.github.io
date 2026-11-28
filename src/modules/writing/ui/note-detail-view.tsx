import Link from 'next/link';
import type { LocalNote } from '../schemas';

type NoteDetailViewProps = {
    note: LocalNote;
};

export function NoteDetailView({ note }: NoteDetailViewProps) {
    return (
        <article className="mx-auto w-full max-w-[85rem] px-4 py-12 sm:px-8 md:py-16">
            <div className="mx-auto max-w-3xl">
                <Link
                    href="/articles"
                    className="font-technical text-ink-secondary hover:text-signal text-xs font-medium tracking-[0.08em] uppercase transition-colors"
                >
                    ← Back to Field Notes
                </Link>

                <header className="border-border-structural mt-6 border-b pb-8">
                    <p className="font-technical text-ink-muted text-xs font-medium tracking-[0.09em] uppercase">
                        {note.date} · {note.topic} · {note.readTime}
                    </p>
                    <h1 className="text-ink-primary mt-3 font-sans text-[clamp(2rem,3.6vw,3rem)] leading-[1.1] font-semibold tracking-[-0.03em]">
                        {note.title}
                    </h1>
                    <p className="text-ink-secondary mt-4 text-[clamp(1.0625rem,1.25vw,1.2rem)] leading-[1.6]">
                        {note.summary}
                    </p>
                </header>

                <div className="mt-8 space-y-10">
                    {note.sections.map((section) => (
                        <section key={section.heading}>
                            <h2 className="text-ink-primary font-sans text-xl font-semibold tracking-[-0.02em]">
                                {section.heading}
                            </h2>
                            <div className="text-ink-secondary mt-3 space-y-4 text-base leading-[1.7]">
                                {section.paragraphs.map((paragraph) => (
                                    <p key={paragraph}>{paragraph}</p>
                                ))}
                            </div>
                            {section.highlights &&
                            section.highlights.length > 0 ? (
                                <ul className="border-border-structural bg-elevated text-ink-primary mt-5 space-y-2 border p-5 text-[15px] leading-[1.6]">
                                    {section.highlights.map((item) => (
                                        <li key={item} className="flex gap-2.5">
                                            <span
                                                aria-hidden="true"
                                                className="font-technical text-signal font-bold"
                                            >
                                                +
                                            </span>
                                            <span>{item}</span>
                                        </li>
                                    ))}
                                </ul>
                            ) : null}
                        </section>
                    ))}
                </div>

                <footer className="border-border-structural mt-12 flex flex-wrap items-center justify-between gap-4 border-t pt-6">
                    <Link
                        href="/articles"
                        className="font-technical text-ink-secondary hover:text-ink-primary text-xs font-medium tracking-[0.08em] uppercase transition-colors"
                    >
                        ← All Field Notes
                    </Link>
                    <Link
                        href="/contact"
                        className="font-technical text-signal hover:text-signal-hover text-xs font-medium tracking-[0.08em] uppercase transition-colors"
                    >
                        Discuss Architecture →
                    </Link>
                </footer>
            </div>
        </article>
    );
}
