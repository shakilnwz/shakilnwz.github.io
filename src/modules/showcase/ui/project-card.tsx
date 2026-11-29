import type { WorkEntry } from '@/modules/showcase/schemas';
import { sanitizeExternalHref } from '@/shared/lib/urls';
import { SiteIcon } from '@/shared/ui';

type ProjectCardProps = {
    project: WorkEntry;
    className?: string;
};

function CardContent({
    project,
    hasLink,
}: {
    project: WorkEntry;
    hasLink: boolean;
}) {
    const tags = project.tags.slice(0, 4);

    return (
        <div className="flex flex-1 flex-col justify-between gap-4 p-5 sm:p-6">
            <div className="space-y-2.5">
                <div className="flex items-start justify-between gap-3">
                    <span className="tech-index text-ink-muted">
                        {project.period}
                    </span>
                    {hasLink ? (
                        <SiteIcon
                            name="arrow-up-right"
                            className="text-brand-accent h-4 w-4 opacity-80 transition-transform duration-150 group-hover:translate-x-0.5 group-hover:opacity-100 motion-reduce:transition-none"
                        />
                    ) : null}
                </div>

                <h3 className="group-hover:text-brand-highlight font-sans text-lg leading-snug font-semibold text-white transition-colors sm:text-xl">
                    {project.title}
                </h3>

                <p className="text-ink-secondary text-sm leading-relaxed">
                    {project.summary}
                </p>
            </div>

            {tags.length > 0 ? (
                <ul className="flex flex-wrap gap-1.5 pt-1">
                    {tags.map((tag) => (
                        <li key={tag} className="code-chip text-[11px]">
                            {tag}
                        </li>
                    ))}
                </ul>
            ) : null}
        </div>
    );
}

export function ProjectCard({ project, className = '' }: ProjectCardProps) {
    const safeHref = sanitizeExternalHref(project.link);
    const sharedClasses = `glass-panel glass-interactive group flex h-full flex-col overflow-hidden rounded-[2px] ${className}`;

    if (!safeHref) {
        return (
            <article data-testid="showcase-card" className={sharedClasses}>
                <CardContent project={project} hasLink={false} />
            </article>
        );
    }

    return (
        <a
            data-testid="showcase-card"
            href={safeHref}
            target="_blank"
            rel="noopener noreferrer"
            className={sharedClasses}
        >
            <CardContent project={project} hasLink />
        </a>
    );
}
