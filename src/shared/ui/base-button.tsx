import type { ReactNode } from 'react';
import type { LinkProps } from 'next/link';
import Link from 'next/link';
import { sanitizeExternalHref } from '@/shared/lib/urls';

type ButtonVariant = 'primary' | 'glass' | 'ghost';

const VARIANT_CLASSES: Record<ButtonVariant, string> = {
    primary:
        'bg-white text-black hover:bg-zinc-200 border border-white font-medium',
    glass: 'glass-pill text-white hover:bg-white/[0.18] font-medium',
    ghost: 'border border-white/15 bg-transparent text-zinc-200 hover:border-brand-y/60 hover:text-white font-medium',
};

const BASE_CLASSES =
    'inline-flex min-h-10 items-center justify-center gap-2 rounded-full px-5 py-2 text-sm transition-colors duration-200 cursor-pointer disabled:cursor-not-allowed disabled:opacity-50';

type BaseButtonProps = {
    children: ReactNode;
    variant?: ButtonVariant;
    className?: string;
    href?: LinkProps<string>['href'];
    externalHref?: string;
    type?: 'button' | 'submit' | 'reset';
    disabled?: boolean;
    onClick?: () => void;
    'aria-label'?: string;
};

export function BaseButton({
    children,
    variant = 'primary',
    className = '',
    href,
    externalHref,
    type = 'button',
    disabled = false,
    onClick,
    'aria-label': ariaLabel,
}: BaseButtonProps) {
    const classes = `${BASE_CLASSES} ${VARIANT_CLASSES[variant]} ${className}`;

    if (href) {
        return (
            <Link href={href} className={classes} aria-label={ariaLabel}>
                {children}
            </Link>
        );
    }

    const safeHref = externalHref ? sanitizeExternalHref(externalHref) : null;
    if (safeHref) {
        return (
            <a
                href={safeHref}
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
            disabled={disabled}
            onClick={onClick}
            aria-label={ariaLabel}
            className={classes}
        >
            {children}
        </button>
    );
}
