import type { Metadata } from 'next';
import { Open_Sans, Space_Grotesk } from 'next/font/google';
import './globals.css';
import { env } from '@/env';
import { StageCanvas } from '@/shared/stage';
import { IdentityBar, SiteFooter } from '@/shared/ui';
import { Providers } from './providers';

const spaceGrotesk = Space_Grotesk({
    subsets: ['latin'],
    weight: ['400', '500', '600', '700'],
    variable: '--font-space-grotesk',
    display: 'swap',
});

const openSans = Open_Sans({
    subsets: ['latin'],
    weight: ['400', '500', '600', '700'],
    variable: '--font-open-sans',
    display: 'swap',
});

export const metadata: Metadata = {
    metadataBase: new URL(env.NEXT_PUBLIC_SITE_URL),
    title: {
        default: 'Shakil Nawaz',
        template: '%s | Shakil Nawaz',
    },
    description:
        'Frontend and design engineer building static-first React and Next.js systems, design architecture, and interactive WebGL.',
};

export default function RootLayout({
    children,
}: Readonly<{
    children: React.ReactNode;
}>) {
    return (
        <html
            lang="en"
            className={`${spaceGrotesk.variable} ${openSans.variable}`}
        >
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
