import type { Metadata } from 'next';
import { BiodataSheet, getBiodataContent } from '@/modules/profile';
import { SectionFrame } from '@/shared/ui';

export const metadata: Metadata = {
    title: 'Biodata',
};

export default function BioPage() {
    const biodata = getBiodataContent();

    return (
        <SectionFrame wide className="print:p-0">
            <BiodataSheet biodata={biodata} />
        </SectionFrame>
    );
}
