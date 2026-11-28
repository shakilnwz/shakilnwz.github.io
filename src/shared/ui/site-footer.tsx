import type { Route } from 'next';
import Link from 'next/link';
import { DhakaTimeLeaf } from './dhaka-time-leaf';

type FooterRoute = {
    label: string;
    href: Route;
};

const ROUTE_INDEX: readonly FooterRoute[] = [
    { label: '01 Index', href: '/' },
    { label: '02 Projects', href: '/projects' },
    { label: '03 About', href: '/about' },
    { label: '04 Field Notes', href: '/articles' },
    { label: '05 Resume (A4)', href: '/resume' },
    { label: '06 Bio (A4)', href: '/bio' },
    { label: '07 Contact', href: '/contact' },
];

export function SiteFooter() {
    return (
        <footer className="border-border-structural bg-canvas border-t print:hidden">
            <div className="mx-auto grid w-full max-w-[85rem] grid-cols-1 md:grid-cols-12">
                <div className="border-border-structural flex flex-col justify-between gap-4 border-b px-4 py-8 sm:px-8 md:col-span-5 md:border-r md:border-b-0">
                    <div>
                        <p className="font-technical text-ink-muted text-xs font-medium tracking-[0.09em] uppercase">
                            MONOGRAPH EDITION · 2026
                        </p>
                        <p className="text-ink-primary mt-2 font-sans text-lg font-semibold tracking-[-0.02em]">
                            Shakil Nawaz
                        </p>
                        <p className="text-ink-secondary mt-1 text-sm">
                            Frontend &amp; Design Engineer · Genforge LLC
                        </p>
                    </div>
                    <div className="flex flex-wrap items-center gap-3">
                        <span className="font-technical text-ink-muted text-xs tracking-[0.06em] uppercase">
                            Dhaka, Bangladesh
                        </span>
                        <span aria-hidden="true" className="text-border-strong">
                            ·
                        </span>
                        <DhakaTimeLeaf />
                    </div>
                </div>

                <div className="border-border-structural border-b px-4 py-8 sm:px-8 md:col-span-4 md:border-r md:border-b-0">
                    <p className="font-technical text-ink-muted text-xs font-medium tracking-[0.09em] uppercase">
                        ROUTE INDEX
                    </p>
                    <ul className="mt-4 grid grid-cols-2 gap-x-4 gap-y-2">
                        {ROUTE_INDEX.map((route) => (
                            <li key={route.href}>
                                <Link
                                    href={route.href}
                                    className="font-technical text-ink-secondary hover:text-signal text-sm transition-colors"
                                >
                                    {route.label}
                                </Link>
                            </li>
                        ))}
                    </ul>
                </div>

                <div className="px-4 py-8 sm:px-8 md:col-span-3">
                    <p className="font-technical text-ink-muted text-xs font-medium tracking-[0.09em] uppercase">
                        CHANNELS
                    </p>
                    <ul className="mt-4 space-y-2">
                        <li>
                            <a
                                href="https://github.com/shakilnwz"
                                target="_blank"
                                rel="noopener noreferrer"
                                className="font-technical text-ink-secondary hover:text-signal inline-flex items-center gap-1 text-sm transition-colors"
                            >
                                GitHub ↗
                            </a>
                        </li>
                        <li>
                            <a
                                href="https://linkedin.com/in/shakilnwz"
                                target="_blank"
                                rel="noopener noreferrer"
                                className="font-technical text-ink-secondary hover:text-signal inline-flex items-center gap-1 text-sm transition-colors"
                            >
                                LinkedIn ↗
                            </a>
                        </li>
                        <li>
                            <a
                                href="mailto:shakilnwz@gmail.com"
                                className="font-technical text-ink-secondary hover:text-signal inline-flex items-center gap-1 text-sm transition-colors"
                            >
                                shakilnwz@gmail.com
                            </a>
                        </li>
                    </ul>
                </div>
            </div>
        </footer>
    );
}
