'use client';

import { useEffect, useRef, useState } from 'react';
import { cn } from '@/shared/lib/cn';

type CopyButtonProps = {
    text: string;
    label: string;
    copiedLabel?: string;
    announcedText?: string;
    className?: string;
};

export function CopyButton({
    text,
    label,
    copiedLabel = 'Copied',
    announcedText = 'Copied to clipboard.',
    className,
}: CopyButtonProps) {
    const [copied, setCopied] = useState(false);
    const timerRef = useRef<number | null>(null);

    useEffect(() => {
        return () => {
            if (timerRef.current !== null) {
                window.clearTimeout(timerRef.current);
            }
        };
    }, []);

    async function handleCopy() {
        try {
            await navigator.clipboard.writeText(text);
            setCopied(true);
            if (timerRef.current !== null) {
                window.clearTimeout(timerRef.current);
            }
            timerRef.current = window.setTimeout(() => {
                setCopied(false);
            }, 2400);
        } catch {
            setCopied(false);
        }
    }

    return (
        <span className="inline-flex items-center">
            <button
                type="button"
                onClick={handleCopy}
                className={cn(
                    'font-technical border-border-strong bg-elevated text-ink-primary hover:border-ink-primary hover:bg-recessed inline-flex items-center gap-2 rounded-[2px] border px-3 py-1.5 text-xs font-medium tracking-[0.06em] uppercase transition-colors duration-200',
                    className
                )}
            >
                {copied ? copiedLabel : label}
            </button>
            <span className="visually-hidden" aria-live="polite">
                {copied ? announcedText : ''}
            </span>
        </span>
    );
}
