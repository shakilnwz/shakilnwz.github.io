'use client';

import { MonographButton } from '@/shared/ui';

type ErrorPageProps = {
    reset: () => void;
};

export default function ErrorPage({ reset }: ErrorPageProps) {
    return (
        <section className="mx-auto flex min-h-[65vh] w-full max-w-[85rem] items-center justify-center px-4 py-20 sm:px-8">
            <div className="border-border-structural bg-elevated max-w-lg border p-8 text-center">
                <p className="font-technical text-signal text-xs font-medium tracking-[0.09em] uppercase">
                    RUNTIME INTERRUPT
                </p>
                <h1 className="text-ink-primary mt-2 font-sans text-2xl font-semibold">
                    Something went wrong
                </h1>
                <p className="text-ink-secondary mt-3 text-sm leading-[1.6]">
                    An unexpected error interrupted this screen. You can retry
                    loading the view or return to the index.
                </p>
                <div className="mt-6 flex flex-wrap justify-center gap-3">
                    <MonographButton onClick={reset}>Try again</MonographButton>
                    <MonographButton variant="secondary" href="/">
                        Back to Index
                    </MonographButton>
                </div>
            </div>
        </section>
    );
}
