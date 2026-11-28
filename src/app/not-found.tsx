import { MonographButton } from '@/shared/ui';

export default function NotFound() {
    return (
        <section className="mx-auto flex min-h-[65vh] w-full max-w-[85rem] items-center justify-center px-4 py-20 sm:px-8">
            <div className="border-border-structural bg-elevated max-w-lg border p-8 text-center">
                <p className="font-technical text-ink-muted text-xs font-medium tracking-[0.09em] uppercase">
                    404 · UNMAPPED ROUTE
                </p>
                <h1 className="text-ink-primary mt-2 font-sans text-3xl font-semibold tracking-[-0.02em]">
                    Page not found
                </h1>
                <p className="text-ink-secondary mt-3 text-sm leading-[1.6]">
                    The requested document does not exist or has moved.
                </p>
                <div className="mt-6 flex justify-center">
                    <MonographButton href="/">Return to Index</MonographButton>
                </div>
            </div>
        </section>
    );
}
