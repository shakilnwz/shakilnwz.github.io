import type { Metadata, Route } from 'next';
import Link from 'next/link';
import {
    getCapabilitiesLedger,
    getProfileOverview,
    getTelemetryCells,
} from '@/modules/profile';
import { getShowcaseCount } from '@/modules/showcase';
import { getFeaturedFieldNotes } from '@/modules/writing';
import { sanitizeExternalHref } from '@/shared/lib/urls';
import { HarmonicStageSlot } from '@/shared/stage';
import { DhakaTimeLeaf, MonographButton } from '@/shared/ui';
import { HeroSettle } from './_components/hero-settle';

export const metadata: Metadata = {
    title: 'Shakil Nawaz | Frontend & Design Engineer',
    description:
        'Web interfaces engineered with physical precision. Frontend Developer at Genforge LLC in Dhaka specializing in React, Next.js, TypeScript, and Three.js.',
};

export default function HomePage() {
    const profile = getProfileOverview();
    const telemetry = getTelemetryCells();
    const capabilities = getCapabilitiesLedger();
    const fieldNotes = getFeaturedFieldNotes();
    const archiveCount = String(getShowcaseCount()).padStart(2, '0');

    return (
        <div className="bg-canvas">
            <section className="border-border-structural border-b">
                <div className="mx-auto grid w-full max-w-[85rem] grid-cols-1 lg:grid-cols-12">
                    <HeroSettle className="flex flex-col justify-between px-4 py-12 sm:px-8 lg:col-span-7 lg:py-16">
                        <div>
                            <p
                                data-hero-settle
                                className="font-technical text-ink-muted text-xs font-medium tracking-[0.09em] uppercase"
                            >
                                {profile.heroKicker}
                            </p>
                            <h1 className="text-ink-primary mt-5 font-sans text-[clamp(2.5rem,5vw,4.75rem)] leading-[1.02] font-semibold tracking-[-0.035em]">
                                {profile.heroHeadline}
                            </h1>
                            <p
                                data-hero-settle
                                className="text-ink-secondary mt-6 max-w-2xl text-[clamp(1.0625rem,1.25vw,1.25rem)] leading-[1.6] tracking-[-0.005em]"
                            >
                                {profile.heroLead}
                            </p>
                        </div>

                        <div
                            data-hero-settle
                            className="mt-10 flex flex-wrap items-center gap-3"
                        >
                            <MonographButton href="/projects" variant="primary">
                                Inspect Work Archive ({archiveCount}) →
                            </MonographButton>
                            <MonographButton href="/resume" variant="secondary">
                                View A4 Resume
                            </MonographButton>
                            <Link
                                href="/contact"
                                className="font-technical text-ink-primary hover:text-signal px-2 py-2 text-sm font-medium tracking-[0.02em] underline decoration-[color:var(--border-strong)] underline-offset-4 transition-colors"
                            >
                                Initiate Inquiry
                            </Link>
                        </div>
                    </HeroSettle>

                    <div className="border-border-structural border-t lg:col-span-5 lg:border-t-0 lg:border-l">
                        <HarmonicStageSlot />
                    </div>
                </div>
            </section>

            <section
                aria-label="Practice telemetry"
                className="border-border-structural border-b"
            >
                <div className="mx-auto grid w-full max-w-[85rem] grid-cols-1 sm:grid-cols-2 lg:grid-cols-4">
                    {telemetry.map((cell, idx) => (
                        <div
                            key={cell.index}
                            className={`border-border-structural px-4 py-6 sm:px-6 ${
                                idx < telemetry.length - 1
                                    ? 'border-b lg:border-r lg:border-b-0'
                                    : ''
                            } ${idx === 0 || idx === 2 ? 'sm:border-r' : ''} ${
                                idx >= 2 ? 'sm:border-b-0' : ''
                            }`}
                        >
                            <p className="font-technical text-ink-muted text-[11px] font-medium tracking-[0.09em] uppercase">
                                {cell.index}
                            </p>
                            <p className="text-ink-primary mt-2 font-sans text-base font-medium tracking-[-0.01em]">
                                {cell.value}
                            </p>
                            <div className="mt-1.5">
                                {cell.liveClock ? (
                                    <DhakaTimeLeaf />
                                ) : (
                                    <p className="font-technical text-ink-muted text-xs">
                                        {cell.detail}
                                    </p>
                                )}
                            </div>
                        </div>
                    ))}
                </div>
            </section>

            <section className="border-border-structural border-b">
                <div className="mx-auto w-full max-w-[85rem] px-4 py-14 sm:px-8">
                    <div className="border-border-structural border-b pb-6">
                        <p className="font-technical text-ink-muted text-xs font-medium tracking-[0.09em] uppercase">
                            01 · PRACTICE
                        </p>
                        <h2 className="text-ink-primary mt-2 font-sans text-[clamp(1.375rem,2vw,1.875rem)] font-semibold tracking-[-0.02em]">
                            How the work is built.
                        </h2>
                    </div>

                    <div className="border-border-structural mt-8 grid grid-cols-1 border-t border-l lg:grid-cols-3">
                        {capabilities.map((item) => (
                            <div
                                key={item.index}
                                className="border-border-structural bg-elevated flex flex-col justify-between gap-6 border-r border-b p-6"
                            >
                                <div>
                                    <p className="font-technical text-signal text-xs font-medium tracking-[0.09em] uppercase">
                                        {item.index}
                                    </p>
                                    <h3 className="text-ink-primary mt-3 font-sans text-lg font-medium tracking-[-0.015em]">
                                        {item.title}
                                    </h3>
                                    <p className="text-ink-secondary mt-3 text-[15px] leading-[1.6]">
                                        {item.stack}
                                    </p>
                                </div>
                                <p className="border-border-structural text-ink-muted border-t pt-3 text-xs leading-[1.5]">
                                    {item.standard}
                                </p>
                            </div>
                        ))}
                    </div>
                </div>
            </section>

            <section className="border-border-structural border-b">
                <div className="mx-auto w-full max-w-[85rem] px-4 py-14 sm:px-8">
                    <div className="flex flex-wrap items-end justify-between gap-4 pb-6">
                        <div>
                            <p className="font-technical text-ink-muted text-xs font-medium tracking-[0.09em] uppercase">
                                02 · FIELD NOTES
                            </p>
                            <h2 className="text-ink-primary mt-2 font-sans text-[clamp(1.375rem,2vw,1.875rem)] font-semibold tracking-[-0.02em]">
                                Recent architecture notes
                            </h2>
                        </div>
                        <Link
                            href="/articles"
                            className="font-technical text-ink-primary hover:text-signal text-xs font-medium tracking-[0.08em] uppercase transition-colors"
                        >
                            All Notes →
                        </Link>
                    </div>

                    <div className="border-border-structural bg-elevated divide-y divide-[color:var(--border-structural)] border">
                        {fieldNotes.map((entry) => {
                            if (entry.kind === 'note') {
                                return (
                                    <Link
                                        key={entry.id}
                                        href={
                                            `/articles/${entry.slug}` as Route
                                        }
                                        className="hover:bg-recessed grid grid-cols-1 items-baseline gap-2 px-5 py-4 transition-colors md:grid-cols-12"
                                    >
                                        <span className="font-technical text-ink-muted text-xs font-medium tracking-[0.08em] uppercase md:col-span-2">
                                            {entry.date}
                                        </span>
                                        <span className="text-ink-primary font-sans text-base font-medium md:col-span-6">
                                            {entry.title}
                                        </span>
                                        <span className="font-technical text-ink-muted text-xs uppercase md:col-span-2">
                                            {entry.topic}
                                        </span>
                                        <span className="font-technical text-signal text-xs font-medium tracking-[0.06em] uppercase md:col-span-2 md:text-right">
                                            {entry.readTime} →
                                        </span>
                                    </Link>
                                );
                            }

                            const externalHref = sanitizeExternalHref(
                                entry.link
                            );
                            return (
                                <div
                                    key={entry.id}
                                    className="grid grid-cols-1 items-baseline gap-2 px-5 py-4 md:grid-cols-12"
                                >
                                    <span className="font-technical text-ink-muted text-xs font-medium tracking-[0.08em] uppercase md:col-span-2">
                                        {entry.date}
                                    </span>
                                    <span className="text-ink-primary font-sans text-base font-medium md:col-span-6">
                                        {entry.title}
                                    </span>
                                    <span className="font-technical text-ink-muted text-xs uppercase md:col-span-2">
                                        {entry.topic}
                                    </span>
                                    <div className="md:col-span-2 md:text-right">
                                        {externalHref ? (
                                            <a
                                                href={externalHref}
                                                target="_blank"
                                                rel="noopener noreferrer"
                                                className="font-technical text-signal text-xs font-medium tracking-[0.06em] uppercase"
                                            >
                                                {entry.sourceLabel} ↗
                                            </a>
                                        ) : null}
                                    </div>
                                </div>
                            );
                        })}
                    </div>
                </div>
            </section>

            <section>
                <div className="mx-auto grid w-full max-w-[85rem] grid-cols-1 md:grid-cols-12">
                    <div className="border-border-structural flex flex-col justify-between gap-6 border-b px-4 py-12 sm:px-8 md:col-span-6 md:border-r md:border-b-0">
                        <div>
                            <p className="font-technical text-ink-muted text-xs font-medium tracking-[0.09em] uppercase">
                                ARCHIVE
                            </p>
                            <h2 className="text-ink-primary mt-2 font-sans text-2xl font-semibold tracking-[-0.02em]">
                                Explore the full project record.
                            </h2>
                            <p className="text-ink-secondary mt-2 text-sm leading-[1.6]">
                                Shipped frontend refactors, design-system
                                builds, and commercial WordPress architecture.
                            </p>
                        </div>
                        <div>
                            <MonographButton
                                href="/projects"
                                variant="secondary"
                            >
                                Open /projects →
                            </MonographButton>
                        </div>
                    </div>

                    <div className="flex flex-col justify-between gap-6 px-4 py-12 sm:px-8 md:col-span-6">
                        <div>
                            <p className="font-technical text-ink-muted text-xs font-medium tracking-[0.09em] uppercase">
                                DISPATCH
                            </p>
                            <h2 className="text-ink-primary mt-2 font-sans text-2xl font-semibold tracking-[-0.02em]">
                                Have a role, system, or build in mind?
                            </h2>
                            <p className="text-ink-secondary mt-2 text-sm leading-[1.6]">
                                Direct email or structured inquiry dispatch from
                                Dhaka (UTC+6), answered within one business day.
                            </p>
                        </div>
                        <div>
                            <MonographButton href="/contact" variant="primary">
                                Open /contact →
                            </MonographButton>
                        </div>
                    </div>
                </div>
            </section>
        </div>
    );
}
