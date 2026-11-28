import type { Metadata } from 'next';
import {
    getBiodataContent,
    getResumeContent,
    ResumeSheet,
} from '@/modules/profile';
import { getProjects } from '@/modules/showcase';
import { SectionFrame } from '@/shared/ui';

export const metadata: Metadata = {
    title: 'Resume',
};

export default function ResumePage() {
    const resume = getResumeContent();
    const biodata = getBiodataContent();
    const featuredProjects = getProjects().slice(0, 2);

    return (
        <SectionFrame wide className="print:p-0">
            <ResumeSheet
                resume={resume}
                biodata={biodata}
                projects={featuredProjects}
            />
        </SectionFrame>
    );
}
