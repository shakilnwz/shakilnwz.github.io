import { sanitizeExternalHref } from '@/shared/lib/urls';
import { type IconName, SiteIcon } from './site-icon';

type SocialLinkProps = {
    href: string;
    label: string;
    icon: IconName;
    className?: string;
};

export function SocialLink({
    href,
    label,
    icon,
    className = '',
}: SocialLinkProps) {
    const safeHref = sanitizeExternalHref(href);
    if (!safeHref) return null;

    return (
        <a
            href={safeHref}
            target="_blank"
            rel="noopener noreferrer"
            aria-label={label}
            className={`text-ink-muted inline-flex min-h-9 min-w-9 items-center justify-center rounded-full transition-colors duration-200 hover:bg-white/[0.08] hover:text-white ${className}`}
        >
            <SiteIcon name={icon} className="h-4 w-4" />
        </a>
    );
}
