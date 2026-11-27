import { BaseButton, GlassPanel } from '@/shared/ui';

export default function NotFound() {
    return (
        <section className="mx-auto flex min-h-[65vh] w-full max-w-[1360px] items-center justify-center px-4 py-20 sm:px-8">
            <GlassPanel variant="strong" className="max-w-lg p-8 text-center">
                <h1 className="text-3xl font-semibold text-white">
                    Page not found
                </h1>
                <p className="text-ink-muted mt-3 text-sm">
                    The requested page does not exist or has moved.
                </p>
                <div className="mt-6 flex justify-center">
                    <BaseButton href="/">Return home</BaseButton>
                </div>
            </GlassPanel>
        </section>
    );
}
