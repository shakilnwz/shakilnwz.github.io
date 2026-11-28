'use client';

import { BaseButton } from '@/shared/ui';

export function PrintTrigger() {
    return (
        <BaseButton variant="glass" onClick={() => window.print()}>
            Print / Save PDF
        </BaseButton>
    );
}
