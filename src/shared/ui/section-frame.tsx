import type { ReactNode } from 'react';

type SectionFrameProps = {
    id?: string;
    title?: string;
    subtitle?: string;
    wide?: boolean;
    className?: string;
    children: ReactNode;
};

export function SectionFrame({
    id,
    title,
    subtitle,
    wide = true,
    className = '',
    children,
}: SectionFrameProps) {
    const maxW = wide ? 'max-w-[1360px]' : 'max-w-5xl';

    return (
        <section
            id={id}
            className={`relative z-10 px-4 py-14 sm:px-8 sm:py-20 ${className}`}
        >
            <div className={`mx-auto w-full ${maxW}`}>
                {title ? (
                    <div className="mb-10 flex flex-col gap-3 border-b border-white/[0.08] pb-6 sm:flex-row sm:items-end sm:justify-between">
                        <h2 className="text-2xl font-semibold text-white sm:text-3xl">
                            {title}
                        </h2>
                        {subtitle ? (
                            <p className="text-ink-muted max-w-md text-sm">
                                {subtitle}
                            </p>
                        ) : null}
                    </div>
                ) : null}
                {children}
            </div>
        </section>
    );
}
