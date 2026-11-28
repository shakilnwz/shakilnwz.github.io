import type { Metadata } from 'next';
import {
    AboutView,
    getBiodataContent,
    getResumeContent,
} from '@/modules/profile';
import { SectionFrame } from '@/shared/ui';

export const metadata: Metadata = {
    title: 'About',
};

export default function AboutPage() {
    const biodata = getBiodataContent();
    const resume = getResumeContent();

    return (
        <SectionFrame wide>
            <AboutView biodata={biodata} resume={resume} />
        </SectionFrame>
    );
}
