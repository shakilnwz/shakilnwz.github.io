'use client';

import type { Route } from 'next';
import Link from 'next/link';
import { usePathname } from 'next/navigation';
import { useEffect, useRef, useState } from 'react';
import { cn } from '@/shared/lib/cn';
import { DhakaTimeLeaf } from './dhaka-time-leaf';

type SiteHeaderProps = {
    projectCount: number;
};

type NavItem = {
    number: string;
    label: string;
    href: Route;
    matchPrefix?: string;
};

const DESKTOP_NAV: readonly NavItem[] = [
    { number: '02', label: 'Projects', href: '/projects' },
    { number: '03', label: 'About', href: '/about' },
    {
        number: '04',
        label: 'Notes',
        href: '/articles',
        matchPrefix: '/articles',
    },
    { number: '05', label: 'Resume', href: '/resume' },
];

const DRAWER_NAV: readonly NavItem[] = [
    { number: '01', label: 'Index', href: '/' },
    { number: '02', label: 'Projects', href: '/projects' },
    { number: '03', label: 'About', href: '/about' },
    {
        number: '04',
        label: 'Field Notes',
        href: '/articles',
        matchPrefix: '/articles',
    },
    { number: '05', label: 'Resume', href: '/resume' },
    { number: '06', label: 'Bio', href: '/bio' },
    { number: '07', label: 'Contact', href: '/contact' },
];

function resolveRouteLabel(pathname: string): string {
    if (pathname === '/') return 'INDEX';
    if (pathname.startsWith('/projects')) return 'PROJECTS';
    if (pathname.startsWith('/about')) return 'ABOUT';
    if (pathname.startsWith('/articles')) return 'NOTES';
    if (pathname.startsWith('/contact')) return 'CONTACT';
    if (pathname.startsWith('/resume')) return 'RESUME';
    if (pathname.startsWith('/bio')) return 'BIO';
    return 'INDEX';
}

function isRouteActive(pathname: string, item: NavItem): boolean {
    if (item.href === '/') return pathname === '/';
    if (item.matchPrefix) return pathname.startsWith(item.matchPrefix);
    return pathname === item.href;
}

function trapDrawerTabKey(
    event: KeyboardEvent,
    container: HTMLElement | null
): void {
    if (event.key !== 'Tab' || !container) return;
    const focusables = container.querySelectorAll<HTMLElement>(
        'a[href], button:not([disabled])'
    );
    const first = focusables.item(0);
    const last = focusables.item(focusables.length - 1);
    if (!first || !last) return;

    if (event.shiftKey && document.activeElement === first) {
        event.preventDefault();
        last.focus();
    } else if (!event.shiftKey && document.activeElement === last) {
        event.preventDefault();
        first.focus();
    }
}

export function SiteHeader({ projectCount }: SiteHeaderProps) {
    const pathname = usePathname() ?? '/';
    const [drawerOpen, setDrawerOpen] = useState(false);
    const triggerRef = useRef<HTMLButtonElement | null>(null);
    const drawerRef = useRef<HTMLDivElement | null>(null);
    const closeBtnRef = useRef<HTMLButtonElement | null>(null);

    const routeLabel = resolveRouteLabel(pathname);
    const formattedCount = String(projectCount).padStart(2, '0');

    useEffect(() => {
        if (!drawerOpen) return;

        closeBtnRef.current?.focus();

        const handleKeyDown = (event: KeyboardEvent) => {
            if (event.key === 'Escape') {
                setDrawerOpen(false);
                triggerRef.current?.focus();
                return;
            }
            trapDrawerTabKey(event, drawerRef.current);
        };

        document.addEventListener('keydown', handleKeyDown);
        return () => document.removeEventListener('keydown', handleKeyDown);
    }, [drawerOpen]);

    const closeDrawer = () => {
        setDrawerOpen(false);
        triggerRef.current?.focus();
    };

    return (
        <>
            <header className="border-border-structural bg-canvas sticky top-0 z-40 h-14 border-b print:hidden">
                <div className="mx-auto flex h-full w-full max-w-[85rem] items-center justify-between px-4 sm:px-8">
                    <div className="flex items-center gap-3">
                        <Link
                            href="/"
                            className="font-technical text-ink-primary hover:text-signal text-base font-bold tracking-[-0.02em] transition-colors"
                            aria-label="Shakil Nawaz Home"
                        >
                            SN
                        </Link>
                        <span
                            aria-hidden="true"
                            className="text-border-strong select-none"
                        >
                            /
                        </span>
                        <span
                            data-testid="header-route-indicator"
                            className="font-technical text-ink-muted text-xs font-medium tracking-[0.09em] uppercase"
                        >
                            {routeLabel}
                        </span>
                    </div>

                    <nav
                        aria-label="Primary"
                        className="hidden h-full items-center gap-7 md:flex"
                    >
                        {DESKTOP_NAV.map((item) => {
                            const active = isRouteActive(pathname, item);
                            return (
                                <Link
                                    key={item.href}
                                    href={item.href}
                                    aria-current={active ? 'page' : undefined}
                                    className={cn(
                                        'font-technical relative inline-flex h-full items-center gap-1.5 text-sm font-medium tracking-[0.02em] transition-colors',
                                        active
                                            ? 'text-ink-primary'
                                            : 'text-ink-secondary hover:text-ink-primary'
                                    )}
                                >
                                    <span>{item.label}</span>
                                    {item.href === '/projects' ? (
                                        <span className="text-ink-muted text-xs">
                                            {formattedCount}
                                        </span>
                                    ) : null}
                                    {active ? (
                                        <span
                                            aria-hidden="true"
                                            className="bg-signal absolute right-0 bottom-0 left-0 h-[2px]"
                                        />
                                    ) : null}
                                </Link>
                            );
                        })}

                        <Link
                            href="/contact"
                            aria-current={
                                pathname === '/contact' ? 'page' : undefined
                            }
                            className={cn(
                                'font-technical rounded-[2px] border px-3.5 py-1.5 text-sm font-medium tracking-[0.02em] transition-colors',
                                pathname === '/contact'
                                    ? 'border-signal bg-signal text-elevated'
                                    : 'border-border-strong bg-elevated text-ink-primary hover:border-ink-primary'
                            )}
                        >
                            Contact
                        </Link>
                    </nav>

                    <button
                        ref={triggerRef}
                        type="button"
                        aria-expanded={drawerOpen}
                        aria-controls="editorial-index-drawer"
                        onClick={() => setDrawerOpen((prev) => !prev)}
                        className="font-technical border-border-strong bg-elevated text-ink-primary rounded-[2px] border px-3 py-1.5 text-xs font-medium tracking-[0.08em] uppercase md:hidden"
                    >
                        {drawerOpen ? 'Close' : 'Menu'}
                    </button>
                </div>
            </header>

            {drawerOpen ? (
                <div
                    id="editorial-index-drawer"
                    ref={drawerRef}
                    role="dialog"
                    aria-modal="true"
                    aria-label="Site directory"
                    className="bg-canvas fixed inset-0 z-50 flex flex-col justify-between p-6 md:hidden print:hidden"
                >
                    <div className="border-border-structural flex items-center justify-between border-b pb-4">
                        <span className="font-technical text-ink-muted text-xs font-medium tracking-[0.09em] uppercase">
                            SN / DIRECTORY
                        </span>
                        <button
                            ref={closeBtnRef}
                            type="button"
                            onClick={closeDrawer}
                            className="font-technical border-border-strong bg-elevated text-ink-primary rounded-[2px] border px-3 py-1.5 text-xs font-medium tracking-[0.08em] uppercase"
                        >
                            Close
                        </button>
                    </div>

                    <nav aria-label="Mobile directory" className="my-auto py-8">
                        <ul className="divide-border-structural border-border-structural divide-y border-y">
                            {DRAWER_NAV.map((item) => {
                                const active = isRouteActive(pathname, item);
                                return (
                                    <li key={item.href}>
                                        <Link
                                            href={item.href}
                                            onClick={() => setDrawerOpen(false)}
                                            aria-current={
                                                active ? 'page' : undefined
                                            }
                                            className="flex items-baseline justify-between py-3.5"
                                        >
                                            <span
                                                className={cn(
                                                    'font-sans text-[28px] leading-tight font-semibold tracking-[-0.02em]',
                                                    active
                                                        ? 'text-signal'
                                                        : 'text-ink-primary'
                                                )}
                                            >
                                                {item.label}
                                            </span>
                                            <span className="font-technical text-ink-muted text-xs font-medium tracking-[0.09em]">
                                                {item.number}
                                            </span>
                                        </Link>
                                    </li>
                                );
                            })}
                        </ul>
                    </nav>

                    <div className="border-border-structural flex items-center justify-between border-t pt-4">
                        <span className="font-technical text-ink-muted text-xs tracking-[0.06em] uppercase">
                            Dhaka, BD
                        </span>
                        <DhakaTimeLeaf />
                    </div>
                </div>
            ) : null}
        </>
    );
}
