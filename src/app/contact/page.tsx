import type { Metadata } from 'next';
import { ContactForm } from '@/modules/inquiry';
import { getProfileOverview } from '@/modules/profile';
import { CopyButton, DhakaTimeLeaf } from '@/shared/ui';

export const metadata: Metadata = {
    title: 'Contact',
    description:
        'Structured inquiry dispatch and direct contact details for Shakil Nawaz in Dhaka (UTC+6).',
};

export default function ContactPage() {
    const profile = getProfileOverview();

    return (
        <div className="bg-canvas">
            <section className="border-border-structural border-b">
                <div className="mx-auto w-full max-w-[85rem] px-4 py-12 sm:px-8 md:py-16">
                    <p className="font-technical text-ink-muted text-xs font-medium tracking-[0.09em] uppercase">
                        07 · DISPATCH DESK
                    </p>
                    <h1 className="text-ink-primary mt-3 font-sans text-[clamp(2rem,3.6vw,3.25rem)] leading-[1.08] font-semibold tracking-[-0.03em]">
                        Initiate an engineering inquiry.
                    </h1>
                </div>
            </section>

            <section>
                <div className="mx-auto grid w-full max-w-[85rem] grid-cols-1 lg:grid-cols-12">
                    <div className="border-border-structural space-y-8 border-b px-4 py-12 sm:px-8 lg:col-span-5 lg:border-r lg:border-b-0">
                        <div>
                            <p className="font-technical text-ink-muted text-xs font-medium tracking-[0.09em] uppercase">
                                DIRECT CHANNEL
                            </p>
                            <p className="text-ink-primary mt-2 font-sans text-lg font-medium">
                                <a
                                    href={`mailto:${profile.email}`}
                                    className="hover:text-signal underline decoration-[color:var(--border-strong)] underline-offset-4 transition-colors"
                                >
                                    {profile.email}
                                </a>
                            </p>
                            <div className="mt-3">
                                <CopyButton
                                    text={profile.email}
                                    label="Copy Email"
                                    copiedLabel="Email Copied"
                                    announcedText="Email address copied to clipboard."
                                />
                            </div>
                        </div>

                        <div className="border-border-structural border-t pt-6">
                            <p className="font-technical text-ink-muted text-xs font-medium tracking-[0.09em] uppercase">
                                EXTERNAL PROFILES
                            </p>
                            <ul className="mt-3 space-y-2">
                                <li>
                                    <a
                                        href={profile.github.url}
                                        target="_blank"
                                        rel="noopener noreferrer"
                                        className="font-technical text-ink-primary hover:text-signal text-sm transition-colors"
                                    >
                                        {profile.github.label} ↗
                                    </a>
                                </li>
                                <li>
                                    <a
                                        href={profile.linkedin.url}
                                        target="_blank"
                                        rel="noopener noreferrer"
                                        className="font-technical text-ink-primary hover:text-signal text-sm transition-colors"
                                    >
                                        {profile.linkedin.label} ↗
                                    </a>
                                </li>
                            </ul>
                        </div>

                        <div className="border-border-structural border-t pt-6">
                            <p className="font-technical text-ink-muted text-xs font-medium tracking-[0.09em] uppercase">
                                LOCAL TIME · DHAKA
                            </p>
                            <div className="mt-2">
                                <DhakaTimeLeaf />
                            </div>
                            <p className="text-ink-secondary mt-3 text-sm leading-[1.6]">
                                {profile.responseExpectation}
                            </p>
                        </div>
                    </div>

                    <div className="px-4 py-12 sm:px-8 lg:col-span-7">
                        <ContactForm />
                    </div>
                </div>
            </section>
        </div>
    );
}
