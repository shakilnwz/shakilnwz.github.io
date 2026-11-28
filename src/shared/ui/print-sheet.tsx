import type { ReactNode } from 'react';
import Link from 'next/link';
import { PrintTrigger } from './print-trigger';

type PrintSheetProps = {
    documentLabel: string;
    toolbarExtra?: ReactNode;
    children: ReactNode;
};

export function PrintSheet({
    documentLabel,
    toolbarExtra,
    children,
}: PrintSheetProps) {
    return (
        <div className="bg-recessed min-h-screen py-8 print:min-h-0 print:bg-white print:py-0">
            <div className="mx-auto mb-6 flex w-full max-w-[210mm] flex-wrap items-center justify-between gap-3 px-4 sm:px-0 print:hidden">
                <div className="flex items-center gap-4">
                    <Link
                        href="/"
                        className="font-technical text-ink-secondary hover:text-ink-primary text-xs font-medium tracking-[0.08em] uppercase transition-colors"
                    >
                        ← Return to Site
                    </Link>
                    <span
                        aria-hidden="true"
                        className="text-border-strong select-none"
                    >
                        /
                    </span>
                    <span className="font-technical text-ink-muted text-xs font-medium tracking-[0.08em] uppercase">
                        {documentLabel}
                    </span>
                </div>

                <div className="flex flex-wrap items-center gap-2.5">
                    {toolbarExtra}
                    <PrintTrigger />
                </div>
            </div>

            <article className="border-border-structural bg-elevated mx-auto w-full max-w-[210mm] border px-6 py-8 sm:px-12 sm:py-12 print:max-w-none print:border-0 print:bg-white print:p-0">
                {children}
            </article>
        </div>
    );
}
