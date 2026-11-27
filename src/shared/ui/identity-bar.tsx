'use client';

import { useEffect, useRef, useState } from 'react';
import type { Route } from 'next';
import Link from 'next/link';
import { usePathname } from 'next/navigation';
import { subscribeLogoEmerge } from '@/shared/stage';
import { EmblemMark } from './emblem-mark';
import { SiteIcon } from './site-icon';
import { StageSlot } from './stage-slot';

type NavItem = {
    href: Route;
    label: string;
};

const NAV_ITEMS: readonly NavItem[] = [
    { href: '/projects', label: 'Projects' },
    { href: '/articles', label: 'Articles' },
    { href: '/about', label: 'About' },
    { href: '/contact', label: 'Contact' },
];

export function IdentityBar() {
    const pathname = usePathname() ?? '/';
    const [scrolled, setScrolled] = useState(false);
    const [emergeAwake, setEmergeAwake] = useState(false);
    const [isCompact, setIsCompact] = useState(false);
    const menuRef = useRef<HTMLUListElement>(null);

    useEffect(() => {
        const onScroll = () => setScrolled(window.scrollY > 36);
        onScroll();
        window.addEventListener('scroll', onScroll, { passive: true });
        return () => window.removeEventListener('scroll', onScroll);
    }, []);

    useEffect(
        () => subscribeLogoEmerge((_value, awake) => setEmergeAwake(awake)),
        []
    );

    useEffect(() => {
        const media = window.matchMedia('(max-width: 639px)');
        const syncMenu = () => setIsCompact(media.matches);
        syncMenu();
        media.addEventListener('change', syncMenu);
        return () => media.removeEventListener('change', syncMenu);
    }, []);

    useEffect(() => {
        const menuEl = menuRef.current;
        if (!menuEl) return;
        if (isCompact) {
            menuEl.setAttribute('popover', 'auto');
        } else {
            menuEl.removeAttribute('popover');
        }
    }, [isCompact]);

    const closeCompactPopover = () => {
        if (!isCompact || !menuRef.current) return;
        if (typeof menuRef.current.hidePopover === 'function') {
            try {
                menuRef.current.hidePopover();
            } catch {
                // Popover was already closed.
            }
        }
    };

    const barWidthClass = scrolled
        ? 'max-w-[600px] rounded-full px-4 py-2 bg-white/[0.16] border border-white/[0.22] shadow-[0_14px_40px_rgba(0,0,0,0.45)] backdrop-blur-2xl'
        : 'max-w-[1360px] rounded-2xl px-2 py-2.5 bg-transparent border border-transparent';

    return (
        <header className="pointer-events-none fixed inset-x-0 top-0 z-50 px-3 pt-3 sm:px-6 sm:pt-4 print:hidden">
            <div
                className={`pointer-events-auto mx-auto flex w-full items-center justify-between gap-3 transition-all duration-300 ${barWidthClass}`}
            >
                <Link
                    href="/"
                    aria-current={pathname === '/' ? 'page' : undefined}
                    className="group inline-flex min-h-10 shrink-0 items-center gap-2.5 rounded-full pr-2 text-sm font-semibold text-white transition-colors hover:text-zinc-200"
                >
                    <StageSlot
                        name="header-logo"
                        className="inline-flex h-7 w-7 shrink-0 items-center justify-center"
                    >
                        <EmblemMark className="h-6 w-6" faded={emergeAwake} />
                    </StageSlot>
                    <span className="whitespace-nowrap">Shakil Nawaz</span>
                </Link>

                <nav
                    aria-label="Primary"
                    className="relative flex items-center"
                >
                    <button
                        type="button"
                        popoverTarget="primary-menu"
                        popoverTargetAction="toggle"
                        aria-controls="primary-menu"
                        aria-label="Menu"
                        className="inline-flex min-h-9 min-w-9 items-center justify-center rounded-full border border-white/15 bg-white/[0.08] px-3 text-xs font-medium text-white sm:hidden"
                    >
                        <SiteIcon name="menu" className="h-4 w-4" />
                    </button>

                    <ul
                        ref={menuRef}
                        id="primary-menu"
                        className="site-menu m-0 hidden list-none flex-col gap-1 rounded-2xl border border-white/20 bg-black/90 p-3 backdrop-blur-2xl sm:static sm:flex sm:flex-row sm:items-center sm:gap-1 sm:rounded-none sm:border-0 sm:bg-transparent sm:p-0 sm:backdrop-blur-none [&:is(:popover-open,.\:popover-open)]:fixed [&:is(:popover-open,.\:popover-open)]:top-16 [&:is(:popover-open,.\:popover-open)]:right-4 [&:is(:popover-open,.\:popover-open)]:left-auto [&:is(:popover-open,.\:popover-open)]:flex [&:is(:popover-open,.\:popover-open)]:min-w-44"
                    >
                        {NAV_ITEMS.map((item) => {
                            const active =
                                pathname === item.href ||
                                pathname.startsWith(`${item.href}/`);
                            return (
                                <li key={item.href}>
                                    <Link
                                        href={item.href}
                                        onClick={closeCompactPopover}
                                        aria-current={
                                            active ? 'page' : undefined
                                        }
                                        className={`inline-flex min-h-9 w-full items-center rounded-full px-3.5 text-sm font-medium whitespace-nowrap transition-colors duration-150 sm:w-auto ${
                                            active
                                                ? 'bg-white/[0.16] text-white ring-1 ring-white/25'
                                                : 'text-zinc-300 hover:bg-white/[0.08] hover:text-white'
                                        }`}
                                    >
                                        {item.label}
                                    </Link>
                                </li>
                            );
                        })}
                    </ul>
                </nav>
            </div>
        </header>
    );
}
