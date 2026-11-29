type EmblemMarkProps = {
    className?: string;
    variant?: 'dark' | 'brand';
    faded?: boolean;
};

const EMBLEM_COLORS = {
    dark: {
        chevron: '#CAD2FF',
        blade: '#7287FD',
    },
    brand: {
        chevron: '#0E2F73',
        blade: '#7287FD',
    },
} as const;

export function EmblemMark({
    className = 'h-6 w-[27px]',
    variant = 'dark',
    faded = false,
}: EmblemMarkProps) {
    const palette = EMBLEM_COLORS[variant];

    return (
        <svg
            aria-hidden="true"
            viewBox="0 0 45 40"
            fill="none"
            className={`${className} transition-opacity duration-200 ${faded ? 'opacity-0' : 'opacity-100'}`}
        >
            <path
                fillRule="evenodd"
                clipRule="evenodd"
                d="M0 0L16.5483 0L45.0001 18.912L28.2164 39.9999L15.7821 40.0001L31.1011 21.1458L0 0Z"
                fill={palette.chevron}
            />
            <path
                fillRule="evenodd"
                clipRule="evenodd"
                d="M22.9785 0L33.4648 0L10.7895 39.9999L0 39.9999L22.9785 0Z"
                fill={palette.blade}
            />
        </svg>
    );
}
