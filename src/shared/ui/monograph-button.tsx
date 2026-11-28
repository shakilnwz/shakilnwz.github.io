import type { ReactNode } from 'react';
import type { Route } from 'next';
import Link from 'next/link';
import { cn } from '@/shared/lib/cn';
import { sanitizeExternalHref } from '@/shared/lib/urls';

type MonographButtonVariant = 'primary' | 'secondary' | 'outline';

type MonographButtonProps = {
    children: ReactNode;
    variant?: MonographButtonVariant;
    href?: Route;
    externalHref?: string;
    onClick?: () => void;
    type?: 'button' | 'submit' | 'reset';
    disabled?: boolean;
    className?: string;
    ariaLabel?: string;
};

const VARIANT_CLASSES: Record<MonographButtonVariant, string> = {
    primary:
        'bg-ink-primary text-elevated border-ink-primary hover:bg-signal hover:border-signal',
    secondary:
        'bg-elevated text-ink-primary border-border-strong hover:border-ink-primary hover:bg-recessed',
    outline:
        'bg-transparent text-ink-primary border-border-structural hover:border-border-strong hover:bg-elevated',
};

const BASE_CLASSES =
    'font-technical inline-flex items-center justify-center gap-2 rounded-[2px] border px-4 py-2.5 text-sm font-medium tracking-[0.02em] transition-colors duration-200 disabled:cursor-not-allowed disabled:opacity-50';

export function MonographButton({
    children,
    variant = 'primary',
    href,
    externalHref,
    onClick,
    type = 'button',
    disabled = false,
    className,
    ariaLabel,
}: MonographButtonProps) {
    const classes = cn(BASE_CLASSES, VARIANT_CLASSES[variant], className);

    if (href) {
        return (
            <Link href={href} className={classes} aria-label={ariaLabel}>
                {children}
            </Link>
        );
    }

    if (externalHref) {
        const safeUrl = sanitizeExternalHref(externalHref);
        if (!safeUrl) return null;
        return (
            <a
                href={safeUrl}
                target="_blank"
                rel="noopener noreferrer"
                className={classes}
                aria-label={ariaLabel}
            >
                {children}
            </a>
        );
    }

    return (
        <button
            type={type}
            onClick={onClick}
            disabled={disabled}
            className={classes}
            aria-label={ariaLabel}
        >
            {children}
        </button>
    );
}
