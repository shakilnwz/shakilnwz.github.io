import type { Metadata } from 'next';
import { SectionFrame } from '@/shared/ui';

export const metadata: Metadata = {
    title: 'About',
};

export default function AboutPage() {
    return (
        <SectionFrame
            title="About"
            subtitle="Background, engineering ethos, and focus."
        >
            <h1 className="sr-only">About</h1>
        </SectionFrame>
    );
}
