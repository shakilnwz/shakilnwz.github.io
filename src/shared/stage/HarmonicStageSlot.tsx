'use client';

import dynamic from 'next/dynamic';
import { HarmonicStaticFallback } from './HarmonicStaticFallback';

const DynamicHarmonicStage = dynamic(
    () => import('./HarmonicStage').then((mod) => mod.HarmonicStage),
    {
        ssr: false,
        loading: () => <HarmonicStaticFallback />,
    }
);

export function HarmonicStageSlot() {
    return <DynamicHarmonicStage />;
}
