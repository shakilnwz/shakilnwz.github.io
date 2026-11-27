'use client';

import { BaseButton, GlassPanel } from '@/shared/ui';

type ErrorPageProps = {
    reset: () => void;
};

export default function ErrorPage({ reset }: ErrorPageProps) {
    return (
        <section className="mx-auto flex min-h-[65vh] w-full max-w-[1360px] items-center justify-center px-4 py-20 sm:px-8">
            <GlassPanel variant="strong" className="max-w-lg p-8 text-center">
                <h1 className="text-2xl font-semibold text-white">
                    Something went wrong
                </h1>
                <p className="text-ink-muted mt-3 text-sm">
                    An unexpected error interrupted this screen. You can retry
                    loading the view or return home.
                </p>
                <div className="mt-6 flex flex-wrap justify-center gap-3">
                    <BaseButton onClick={reset}>Try again</BaseButton>
                    <BaseButton variant="glass" href="/">
                        Back home
                    </BaseButton>
                </div>
            </GlassPanel>
        </section>
    );
}
