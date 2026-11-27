import type { Metadata } from 'next';
import { SectionFrame } from '@/shared/ui';

export const metadata: Metadata = {
    title: 'Projects',
};

export default function ProjectsPage() {
    return (
        <SectionFrame
            title="Projects"
            subtitle="Selected work across web platforms and tooling."
        >
            <h1 className="sr-only">Projects</h1>
        </SectionFrame>
    );
}
