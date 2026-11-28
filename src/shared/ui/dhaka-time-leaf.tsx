'use client';

import { useEffect, useState } from 'react';
import { formatDhakaTime } from '@/shared/lib/dhaka-clock';

export function DhakaTimeLeaf() {
    const [timeText, setTimeText] = useState<string>('UTC+6');

    useEffect(() => {
        const update = () => {
            setTimeText(`${formatDhakaTime()} UTC+6`);
        };
        update();
        const id = window.setInterval(update, 1000);
        return () => window.clearInterval(id);
    }, []);

    return (
        <span className="font-technical text-ink-muted text-xs tracking-[0.06em] uppercase">
            {timeText}
        </span>
    );
}
