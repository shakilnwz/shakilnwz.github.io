import type { Metadata } from 'next';
import { ContactForm } from '@/modules/inquiry';
import { SectionFrame } from '@/shared/ui';

export const metadata: Metadata = {
    title: 'Contact',
};

export default function ContactPage() {
    return (
        <SectionFrame wide>
            <div className="mx-auto max-w-2xl space-y-8">
                <div className="space-y-3">
                    <h1 className="font-sans text-4xl font-semibold tracking-tight text-white sm:text-5xl">
                        Contact
                    </h1>
                    <p className="text-ink-muted text-sm leading-relaxed sm:text-base">
                        Send a direct inquiry for software engineering roles,
                        frontend architecture, or WordPress work.
                    </p>
                </div>

                <ContactForm />
            </div>
        </SectionFrame>
    );
}
