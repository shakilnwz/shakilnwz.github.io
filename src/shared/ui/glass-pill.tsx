import type { ReactNode } from 'react';

type GlassPillProps = {
    children: ReactNode;
    className?: string;
};

export function GlassPill({ children, className = '' }: GlassPillProps) {
    return (
        <span
            className={`glass-pill inline-flex items-center gap-1.5 rounded-full px-3 py-1 text-xs font-medium text-zinc-100 ${className}`}
        >
            {children}
        </span>
    );
}
