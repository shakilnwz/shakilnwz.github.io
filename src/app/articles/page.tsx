import type { Metadata } from 'next';
import { SectionFrame } from '@/shared/ui';

export const metadata: Metadata = {
    title: 'Articles',
};

export default function ArticlesPage() {
    return (
        <SectionFrame
            title="Articles"
            subtitle="Engineering notes and workflow explorations."
        >
            <h1 className="sr-only">Articles</h1>
        </SectionFrame>
    );
}
