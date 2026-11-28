import type { Metadata } from 'next';
import { Open_Sans, Space_Grotesk } from 'next/font/google';
import './globals.css';
import { env } from '@/env';
import { getShowcaseCount } from '@/modules/showcase';
import { SiteFooter, SiteHeader } from '@/shared/ui';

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
        'Frontend & Design Engineer at Genforge LLC building static-first React and Next.js interfaces, design systems, and procedural WebGL.',
};

export default function RootLayout({
    children,
}: Readonly<{
    children: React.ReactNode;
}>) {
    const projectCount = getShowcaseCount();

    return (
        <html
            lang="en"
            className={`${spaceGrotesk.variable} ${openSans.variable}`}
        >
            <body className="bg-canvas text-ink-primary flex min-h-screen flex-col antialiased">
                <a href="#main-content" className="skip-link visually-hidden">
                    Skip to main content
                </a>
                <SiteHeader projectCount={projectCount} />
                <main
                    id="main-content"
                    tabIndex={-1}
                    className="route-transition flex-1"
                >
                    {children}
                </main>
                <SiteFooter />
            </body>
        </html>
    );
}
