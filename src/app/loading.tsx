export default function Loading() {
    return (
        <div
            role="status"
            aria-label="Loading page content"
            className="mx-auto flex min-h-screen w-full max-w-[85rem] flex-col justify-center gap-6 px-4 py-16 sm:px-8"
        >
            <div className="bg-recessed h-10 w-64 animate-pulse rounded-[2px]" />
            <div className="bg-recessed h-5 w-full max-w-xl animate-pulse rounded-[2px]" />
            <div className="grid gap-6 pt-4 sm:grid-cols-2 lg:grid-cols-3">
                <div className="border-border-structural bg-elevated h-44 animate-pulse border" />
                <div className="border-border-structural bg-elevated h-44 animate-pulse border" />
                <div className="border-border-structural bg-elevated h-44 animate-pulse border" />
            </div>
        </div>
    );
}
