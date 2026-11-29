import type { Metadata } from 'next';
import {
    getBiodataContent,
    getResumeContent,
    ResumeSheet,
} from '@/modules/profile';
import { getFlagshipDossiers } from '@/modules/showcase';
import { SectionFrame } from '@/shared/ui';

export const metadata: Metadata = {
    title: 'Resume',
};

export default function ResumePage() {
    const resume = getResumeContent();
    const biodata = getBiodataContent();
    const featuredProjects = getFlagshipDossiers()
        .slice(0, 2)
        .map((project) => ({
            title: project.title,
            startDate: project.period,
            endDate: project.year,
            summary: project.summary,
        }));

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
