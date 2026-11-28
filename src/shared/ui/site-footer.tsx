'use client';

import Link from 'next/link';
import { usePathname } from 'next/navigation';
import { SocialLink } from './social-link';

const SOCIALS = [
    {
        href: 'https://github.com/shakilnwz',
        label: 'GitHub profile',
        icon: 'github' as const,
    },
    {
        href: 'https://www.linkedin.com/in/shakilnwz/',
        label: 'LinkedIn profile',
        icon: 'linkedin' as const,
    },
    {
        href: 'https://twitter.com/shakilnwz',
        label: 'Twitter profile',
        icon: 'twitter' as const,
    },
];

export function SiteFooter() {
    const pathname = usePathname() ?? '/';
    if (pathname === '/resume' || pathname === '/bio') {
        return null;
    }

    return (
        <footer className="relative z-10 border-t border-white/[0.08] px-4 py-10 sm:px-8 print:hidden">
            <div className="mx-auto flex w-full max-w-[1360px] flex-col gap-6 sm:flex-row sm:items-center sm:justify-between">
                <div className="text-ink-muted flex flex-wrap items-center gap-x-6 gap-y-2 text-sm">
                    <span className="font-medium text-white">Shakil Nawaz</span>
                    <span>Dhaka, Bangladesh</span>
                    <span>2026</span>
                </div>

                <div className="flex flex-wrap items-center gap-4">
                    <div className="text-ink-muted flex items-center gap-4 text-sm">
                        <Link
                            href="/resume"
                            className="transition-colors hover:text-white"
                        >
                            Resume
                        </Link>
                        <Link
                            href="/bio"
                            className="transition-colors hover:text-white"
                        >
                            Biodata
                        </Link>
                    </div>
                    <div className="flex items-center gap-1">
                        {SOCIALS.map((item) => (
                            <SocialLink
                                key={item.href}
                                href={item.href}
                                label={item.label}
                                icon={item.icon}
                            />
                        ))}
                    </div>
                </div>
            </div>
        </footer>
    );
}
