import type { Metadata } from 'next';
import { BiodataSheet } from '@/modules/profile';

export const metadata: Metadata = {
    title: 'Bio',
    description:
        'Printable single-page A4 profile and bio sheet for Shakil Nawaz.',
};

export default function BioPage() {
    return <BiodataSheet />;
}
