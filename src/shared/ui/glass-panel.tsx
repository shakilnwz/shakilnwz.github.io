import type { ReactNode } from 'react';

type GlassPanelProps = {
    children: ReactNode;
    variant?: 'default' | 'strong';
    interactive?: boolean;
    className?: string;
    as?: 'div' | 'article' | 'section';
};

export function GlassPanel({
    children,
    variant = 'default',
    interactive = false,
    className = '',
    as: Tag = 'div',
}: GlassPanelProps) {
    const surfaceClass =
        variant === 'strong' ? 'glass-panel-strong' : 'glass-panel';
    const interactiveClass = interactive ? 'glass-interactive' : '';

    return (
        <Tag
            className={`rounded-2xl ${surfaceClass} ${interactiveClass} ${className}`}
        >
            {children}
        </Tag>
    );
}
