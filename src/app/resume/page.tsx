import type { Metadata } from 'next';
import { SectionFrame } from '@/shared/ui';

export const metadata: Metadata = {
    title: 'Resume',
};

export default function ResumePage() {
    return (
        <SectionFrame
            title="Resume"
            subtitle="Curriculum vitae and technical credentials."
        >
            <h1 className="sr-only">Resume</h1>
        </SectionFrame>
    );
}
