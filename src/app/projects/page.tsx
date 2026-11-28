import type { Metadata } from 'next';
import {
    ArchiveLedger,
    FlagshipDossierList,
    getArchiveProjects,
    getFlagshipDossiers,
    getShowcaseCount,
} from '@/modules/showcase';

export const metadata: Metadata = {
    title: 'Projects',
    description:
        'Flagship engineering dossiers and production archive across React, Next.js, frontend refactors, and WordPress systems.',
};

export default function ProjectsPage() {
    const dossiers = getFlagshipDossiers();
    const archiveProjects = getArchiveProjects();
    const totalCount = String(getShowcaseCount()).padStart(2, '0');

    return (
        <div className="bg-canvas">
            <section className="border-border-structural border-b">
                <div className="mx-auto w-full max-w-[85rem] px-4 py-12 sm:px-8 md:py-16">
                    <p className="font-technical text-ink-muted text-xs font-medium tracking-[0.09em] uppercase">
                        WORK ARCHIVE · {totalCount} RECORDED BUILDS
                    </p>
                    <h1 className="text-ink-primary mt-3 font-sans text-[clamp(2rem,3.6vw,3.25rem)] leading-[1.08] font-semibold tracking-[-0.03em]">
                        Shipped work and architectural decisions.
                    </h1>
                    <p className="text-ink-secondary mt-4 max-w-2xl text-[clamp(1.0625rem,1.25vw,1.2rem)] leading-[1.6]">
                        Flagship dossiers document problem context, technical
                        constraints, and tradeoffs; the production ledger tracks
                        delivered client sites.
                    </p>
                </div>
            </section>

            <section className="border-border-structural border-b">
                <div className="mx-auto w-full max-w-[85rem] px-4 py-12 sm:px-8">
                    <p className="font-technical text-ink-muted mb-6 text-xs font-medium tracking-[0.09em] uppercase">
                        TIER 01 · FLAGSHIP DOSSIERS
                    </p>
                    <FlagshipDossierList dossiers={dossiers} />
                </div>
            </section>

            <section>
                <div className="mx-auto w-full max-w-[85rem] px-4 py-12 sm:px-8">
                    <p className="font-technical text-ink-muted mb-2 text-xs font-medium tracking-[0.09em] uppercase">
                        TIER 02 · PRODUCTION ARCHIVE LEDGER
                    </p>
                    <h2 className="text-ink-primary mb-6 font-sans text-[clamp(1.375rem,2vw,1.875rem)] font-semibold tracking-[-0.02em]">
                        Commercial client builds
                    </h2>
                    <ArchiveLedger entries={archiveProjects} />
                </div>
            </section>
        </div>
    );
}
