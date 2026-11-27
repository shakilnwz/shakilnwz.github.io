export default function Loading() {
    return (
        <div
            role="status"
            aria-label="Loading page content"
            className="mx-auto flex min-h-[60vh] w-full max-w-[1360px] flex-col justify-center gap-6 px-4 py-16 sm:px-8"
        >
            <div className="h-10 w-64 animate-pulse rounded-xl bg-white/[0.08]" />
            <div className="h-5 w-full max-w-xl animate-pulse rounded-lg bg-white/[0.05]" />
            <div className="grid gap-6 pt-4 sm:grid-cols-2 lg:grid-cols-3">
                <div className="h-44 animate-pulse rounded-2xl bg-white/[0.05]" />
                <div className="h-44 animate-pulse rounded-2xl bg-white/[0.05]" />
                <div className="h-44 animate-pulse rounded-2xl bg-white/[0.05]" />
            </div>
        </div>
    );
}
