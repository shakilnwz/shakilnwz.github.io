import type { Metadata } from 'next';
import { SectionFrame } from '@/shared/ui';

export const metadata: Metadata = {
    title: 'Contact',
};

export default function ContactPage() {
    return (
        <SectionFrame
            title="Contact"
            subtitle="Reach out for software engineering work."
        >
            <h1 className="sr-only">Contact</h1>
        </SectionFrame>
    );
}
