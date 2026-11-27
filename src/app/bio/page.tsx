import type { Metadata } from 'next';
import { SectionFrame } from '@/shared/ui';

export const metadata: Metadata = {
    title: 'Biodata',
};

export default function BioPage() {
    return (
        <SectionFrame
            title="Biodata"
            subtitle="Personal and educational overview."
        >
            <h1 className="sr-only">Biodata</h1>
        </SectionFrame>
    );
}
