import { sanitizeExternalHref } from '@/shared/lib/urls';
import type { FlagshipDossier } from '../schemas';

type FlagshipDossierListProps = {
    dossiers: readonly FlagshipDossier[];
};

export function FlagshipDossierList({ dossiers }: FlagshipDossierListProps) {
    return (
        <div className="divide-border-structural border-border-structural divide-y border-y">
            {dossiers.map((dossier) => {
                const liveHref = sanitizeExternalHref(dossier.link);
                const repoHref = sanitizeExternalHref(dossier.repoLink);

                return (
                    <article
                        key={dossier.id}
                        className="grid grid-cols-1 gap-8 py-10 md:grid-cols-12"
                    >
                        <div className="flex flex-col justify-between gap-5 md:col-span-4">
                            <div>
                                <p className="font-technical text-signal text-xs font-medium tracking-[0.09em] uppercase">
                                    {dossier.index} · {dossier.discipline}
                                </p>
                                <p className="font-technical text-ink-muted mt-1 text-xs">
                                    {dossier.period} · {dossier.role}
                                </p>
                                <div className="mt-4 flex flex-wrap gap-1.5">
                                    {dossier.stack.map((tech) => (
                                        <span key={tech} className="code-chip">
                                            {tech}
                                        </span>
                                    ))}
                                </div>
                            </div>

                            <div className="flex flex-wrap items-center gap-4">
                                {liveHref ? (
                                    <a
                                        href={liveHref}
                                        target="_blank"
                                        rel="noopener noreferrer"
                                        className="font-technical text-ink-primary hover:text-signal inline-flex items-center gap-1 text-sm font-medium underline decoration-[color:var(--border-strong)] underline-offset-4 transition-colors"
                                    >
                                        {dossier.linkLabel ?? 'Open Live Site'}{' '}
                                        ↗
                                    </a>
                                ) : null}
                                {repoHref ? (
                                    <a
                                        href={repoHref}
                                        target="_blank"
                                        rel="noopener noreferrer"
                                        className="font-technical text-ink-secondary hover:text-signal inline-flex items-center gap-1 text-sm transition-colors"
                                    >
                                        Source ↗
                                    </a>
                                ) : null}
                            </div>
                        </div>

                        <div className="md:col-span-8">
                            <h3 className="text-ink-primary font-sans text-2xl font-semibold tracking-[-0.02em]">
                                {dossier.title}
                            </h3>

                            <dl className="mt-5 grid grid-cols-1 gap-4 sm:grid-cols-3">
                                <div className="border-border-structural bg-elevated border p-4">
                                    <dt className="font-technical text-ink-muted text-[11px] font-medium tracking-[0.09em] uppercase">
                                        Context
                                    </dt>
                                    <dd className="text-ink-secondary mt-2 text-sm leading-[1.6]">
                                        {dossier.context}
                                    </dd>
                                </div>
                                <div className="border-border-structural bg-elevated border p-4">
                                    <dt className="font-technical text-ink-muted text-[11px] font-medium tracking-[0.09em] uppercase">
                                        Architecture Decision
                                    </dt>
                                    <dd className="text-ink-secondary mt-2 text-sm leading-[1.6]">
                                        {dossier.architectureDecision}
                                    </dd>
                                </div>
                                <div className="border-border-structural bg-elevated border p-4">
                                    <dt className="font-technical text-ink-muted text-[11px] font-medium tracking-[0.09em] uppercase">
                                        Outcome / Constraint
                                    </dt>
                                    <dd className="text-ink-primary mt-2 text-sm leading-[1.6]">
                                        {dossier.outcome}
                                    </dd>
                                </div>
                            </dl>

                            <details className="border-border-structural bg-elevated mt-4 border">
                                <summary className="font-technical text-ink-primary hover:bg-recessed cursor-pointer list-none px-4 py-3 text-xs font-medium tracking-[0.08em] uppercase transition-colors select-none">
                                    + Inspect Technical Specification
                                </summary>
                                <div className="border-border-structural space-y-3 border-t px-4 py-4 text-sm leading-[1.6]">
                                    <p className="text-ink-secondary">
                                        <strong className="text-ink-primary font-medium">
                                            Rationale:{' '}
                                        </strong>
                                        {dossier.technicalSpec.rationale}
                                    </p>
                                    <p className="text-ink-secondary">
                                        <strong className="text-ink-primary font-medium">
                                            Trade-offs:{' '}
                                        </strong>
                                        {dossier.technicalSpec.tradeoffs}
                                    </p>
                                    <ul className="text-ink-secondary list-disc space-y-1 pl-5">
                                        {dossier.technicalSpec.implementationDetails.map(
                                            (detail) => (
                                                <li key={detail}>{detail}</li>
                                            )
                                        )}
                                    </ul>
                                </div>
                            </details>
                        </div>
                    </article>
                );
            })}
        </div>
    );
}
