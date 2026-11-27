import type { Metadata } from 'next';
import '@fontsource-variable/inter';
import '@fontsource-variable/jetbrains-mono';
import '@fontsource-variable/space-grotesk';
import './globals.css';
import { env } from '@/env';
import { StageCanvas } from '@/shared/stage';
import { IdentityBar, SiteFooter } from '@/shared/ui';
import { Providers } from './providers';

export const metadata: Metadata = {
    metadataBase: new URL(env.NEXT_PUBLIC_SITE_URL),
    title: {
        default: 'Shakil Nawaz',
        template: '%s | Shakil Nawaz',
    },
    description:
        'Software engineer building responsive web interfaces, full stack applications, and interactive 3D graphics.',
};

export default function RootLayout({
    children,
}: Readonly<{
    children: React.ReactNode;
}>) {
    return (
        <html lang="en">
            <body className="min-h-screen bg-black text-white antialiased">
                <a href="#main-content" className="skip-link visually-hidden">
                    Skip to main content
                </a>
                <StageCanvas />
                <IdentityBar />
                <div id="smooth-wrapper" className="relative z-10 min-h-screen">
                    <div
                        id="smooth-content"
                        className="flex min-h-screen flex-col pt-20 print:pt-0"
                    >
                        <Providers>
                            <main
                                id="main-content"
                                tabIndex={-1}
                                className="flex-1"
                            >
                                {children}
                            </main>
                            <SiteFooter />
                        </Providers>
                    </div>
                </div>
            </body>
        </html>
    );
}
