import Link from 'next/link';
import {
    getCareerTrajectory,
    getOperatingPrinciples,
    getProfileOverview,
} from '../data';

export function AboutView() {
    const profile = getProfileOverview();
    const trajectory = getCareerTrajectory();
    const principles = getOperatingPrinciples();

    return (
        <div className="bg-canvas">
            <section className="border-border-structural border-b">
                <div className="mx-auto grid w-full max-w-[85rem] grid-cols-1 md:grid-cols-12">
                    <div className="border-border-structural border-b px-4 py-12 sm:px-8 md:col-span-4 md:border-r md:border-b-0 md:py-16">
                        <p className="font-technical text-ink-muted text-xs font-medium tracking-[0.09em] uppercase">
                            01 / ENGINEERING PROFILE
                        </p>
                        <h1 className="text-ink-primary mt-4 font-sans text-[clamp(2rem,3.6vw,3.25rem)] leading-[1.08] font-semibold tracking-[-0.03em]">
                            Analytical rigor applied to interfaces.
                        </h1>
                        <div className="mt-8 flex flex-wrap gap-3">
                            <Link
                                href="/resume"
                                className="font-technical border-ink-primary bg-ink-primary text-elevated hover:bg-signal hover:border-signal rounded-[2px] border px-4 py-2 text-xs font-medium tracking-[0.06em] uppercase transition-colors"
                            >
                                View A4 Resume
                            </Link>
                            <Link
                                href="/bio"
                                className="font-technical border-border-strong bg-elevated text-ink-primary hover:border-ink-primary rounded-[2px] border px-4 py-2 text-xs font-medium tracking-[0.06em] uppercase transition-colors"
                            >
                                View A4 Bio
                            </Link>
                        </div>
                    </div>

                    <div className="px-4 py-12 sm:px-8 md:col-span-8 md:py-16">
                        <p className="text-ink-primary text-[clamp(1.0625rem,1.25vw,1.25rem)] leading-[1.6] font-normal tracking-[-0.005em]">
                            {profile.aboutLead}
                        </p>
                        <div className="text-ink-secondary mt-6 space-y-4 text-base leading-[1.68]">
                            {profile.aboutNarrative.map((paragraph) => (
                                <p key={paragraph}>{paragraph}</p>
                            ))}
                        </div>
                    </div>
                </div>
            </section>

            <section className="border-border-structural border-b">
                <div className="mx-auto w-full max-w-[85rem] px-4 py-12 sm:px-8">
                    <p className="font-technical text-ink-muted text-xs font-medium tracking-[0.09em] uppercase">
                        02 / CAREER TRAJECTORY
                    </p>
                    <h2 className="text-ink-primary mt-2 font-sans text-[clamp(1.375rem,2vw,1.875rem)] font-semibold tracking-[-0.02em]">
                        Reverse-chronological record
                    </h2>

                    <div className="border-border-structural bg-elevated mt-8 divide-y divide-[color:var(--border-structural)] border">
                        {trajectory.map((row) => (
                            <div
                                key={row.period}
                                className="grid grid-cols-1 gap-4 p-6 md:grid-cols-12 md:gap-8"
                            >
                                <div className="md:col-span-3">
                                    <p className="font-technical text-signal text-xs font-medium tracking-[0.09em] uppercase">
                                        {row.period}
                                    </p>
                                    <p className="font-technical text-ink-muted mt-1 text-xs">
                                        {row.location}
                                    </p>
                                </div>
                                <div className="md:col-span-4">
                                    <h3 className="text-ink-primary font-sans text-lg font-medium tracking-[-0.015em]">
                                        {row.role}
                                    </h3>
                                    <p className="text-ink-secondary mt-1 text-sm">
                                        {row.organization}
                                    </p>
                                </div>
                                <div className="md:col-span-5">
                                    <p className="text-ink-secondary text-[15px] leading-[1.6]">
                                        {row.summary}
                                    </p>
                                </div>
                            </div>
                        ))}
                    </div>
                </div>
            </section>

            <section>
                <div className="mx-auto w-full max-w-[85rem] px-4 py-12 sm:px-8">
                    <p className="font-technical text-ink-muted text-xs font-medium tracking-[0.09em] uppercase">
                        03 / OPERATING PRINCIPLES
                    </p>
                    <h2 className="text-ink-primary mt-2 font-sans text-[clamp(1.375rem,2vw,1.875rem)] font-semibold tracking-[-0.02em]">
                        Engineering heuristics
                    </h2>

                    <div className="border-border-structural mt-8 grid grid-cols-1 border-t border-l md:grid-cols-2">
                        {principles.map((item) => (
                            <div
                                key={item.index}
                                className="border-border-structural bg-elevated border-r border-b p-6"
                            >
                                <p className="font-technical text-ink-muted text-xs font-medium tracking-[0.09em] uppercase">
                                    PRINCIPLE {item.index}
                                </p>
                                <h3 className="text-ink-primary mt-2 font-sans text-lg font-medium tracking-[-0.015em]">
                                    {item.title}
                                </h3>
                                <p className="text-ink-secondary mt-2 text-[15px] leading-[1.6]">
                                    {item.rationale}
                                </p>
                            </div>
                        ))}
                    </div>
                </div>
            </section>
        </div>
    );
}
