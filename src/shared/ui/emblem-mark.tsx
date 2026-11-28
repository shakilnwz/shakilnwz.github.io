type EmblemMarkProps = {
    className?: string;
    faded?: boolean;
};

export function EmblemMark({
    className = 'h-6 w-6',
    faded = false,
}: EmblemMarkProps) {
    return (
        <svg
            aria-hidden="true"
            viewBox="0 0 100 100"
            fill="none"
            className={`${className} transition-opacity duration-200 ${faded ? 'opacity-0' : 'opacity-100'}`}
        >
            <polygon
                points="20,18 62,18 46,82 14,82"
                fill="var(--color-brand-primary)"
            />
            <polygon
                points="46,18 86,50 48,82 32,82 62,50 32,18"
                fill="var(--color-brand-accent)"
            />
        </svg>
    );
}
