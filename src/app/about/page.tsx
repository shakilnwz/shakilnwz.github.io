import type { Metadata } from 'next';
import { AboutView } from '@/modules/profile';

export const metadata: Metadata = {
    title: 'About',
    description:
        'Engineering profile, career trajectory from Physics and QA to Genforge LLC, and operating principles.',
};

export default function AboutPage() {
    return <AboutView />;
}
