'use client';

import type { ReactNode } from 'react';
import { useEffect, useRef } from 'react';
import { registerSlot } from '@/shared/stage';

type StageSlotProps = {
    name: string;
    className?: string;
    children: ReactNode;
};

export function StageSlot({ name, className = '', children }: StageSlotProps) {
    const slotRef = useRef<HTMLDivElement>(null);

    useEffect(() => {
        const element = slotRef.current;
        registerSlot(name, element);
        return () => {
            registerSlot(name, null);
        };
    }, [name]);

    return (
        <div ref={slotRef} className={className}>
            {children}
        </div>
    );
}
