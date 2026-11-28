import type { Metadata } from 'next';
import { ResumeSheet } from '@/modules/profile';

export const metadata: Metadata = {
    title: 'Resume',
    description:
        'Printable A4 curriculum vitae for Shakil Nawaz, Frontend Developer at Genforge LLC.',
};

export default function ResumePage() {
    return <ResumeSheet />;
}
