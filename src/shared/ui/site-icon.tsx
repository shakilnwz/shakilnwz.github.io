import iconPaths from '@/assets/icons/icons.json';

export type IconName = keyof typeof iconPaths | 'arrow-up-right' | 'menu';

const EXTRA_PATHS: Record<'arrow-up-right' | 'menu', string> = {
    'arrow-up-right': 'M4.5 3.5h8v8m0-8-8.5 8.5',
    menu: 'M2 4.5h12M2 8h12M2 11.5h12',
};

type SiteIconProps = {
    name: IconName;
    className?: string;
};

export function SiteIcon({ name, className = 'h-4 w-4' }: SiteIconProps) {
    if (name === 'arrow-up-right' || name === 'menu') {
        return (
            <svg
                aria-hidden="true"
                viewBox="0 0 16 16"
                fill="none"
                stroke="currentColor"
                strokeWidth="1.5"
                strokeLinecap="round"
                strokeLinejoin="round"
                className={className}
            >
                <path d={EXTRA_PATHS[name]} />
            </svg>
        );
    }

    return (
        <svg
            aria-hidden="true"
            viewBox="0 0 16 16"
            fill="currentColor"
            className={className}
        >
            <path d={iconPaths[name]} />
        </svg>
    );
}
