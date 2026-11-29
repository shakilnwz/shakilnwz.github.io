import type { Metadata } from 'next';
import { getWorkEntries, ShowcaseGallery } from '@/modules/showcase';
import { SectionFrame } from '@/shared/ui';

export const metadata: Metadata = {
    title: 'Projects',
};

export default function ProjectsPage() {
    const projects = getWorkEntries();

    return (
        <SectionFrame wide>
            <div className="space-y-8 sm:space-y-12">
                <div className="max-w-2xl space-y-3">
                    <h1 className="font-sans text-4xl font-semibold tracking-tight text-white sm:text-5xl">
                        Projects
                    </h1>
                    <p className="text-ink-muted text-sm leading-relaxed sm:text-base">
                        Production websites, CSS refactors, and interactive
                        front-end builds shipped over time.
                    </p>
                </div>

                <ShowcaseGallery projects={projects} />
            </div>
        </SectionFrame>
    );
}
