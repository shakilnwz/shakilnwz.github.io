import Image from 'next/image';
import type { Project } from '@/modules/showcase/schemas';
import { sanitizeExternalHref } from '@/shared/lib/urls';
import { SiteIcon } from '@/shared/ui';
import { PROJECT_THUMBNAILS } from './thumbnails';

type ProjectCardProps = {
    project: Project;
    className?: string;
};

function CardContent({
    project,
    hasLink,
}: {
    project: Project;
    hasLink: boolean;
}) {
    const thumbnail = PROJECT_THUMBNAILS[project.thumbnail];
    const tags = project.tags.slice(0, 4);

    return (
        <>
            <div className="bg-base-x/80 relative aspect-[16/10] w-full shrink-0 overflow-hidden">
                <Image
                    src={thumbnail}
                    alt={project.title}
                    fill
                    sizes="(min-width: 768px) 50vw, 100vw"
                    className="object-cover object-center transition-transform duration-300 ease-out group-hover:scale-[1.03] motion-reduce:transition-none motion-reduce:group-hover:scale-100"
                />
                <div
                    aria-hidden="true"
                    className="pointer-events-none absolute inset-0 bg-gradient-to-t from-black/60 via-transparent to-transparent"
                />
            </div>

            <div className="flex flex-1 flex-col justify-between gap-4 p-5 sm:p-6">
                <div className="space-y-2.5">
                    <div className="flex items-start justify-between gap-3">
                        <span className="text-ink-muted font-mono text-xs">
                            {project.endDate}
                        </span>
                        {hasLink ? (
                            <SiteIcon
                                name="arrow-up-right"
                                className="text-brand-y h-4 w-4 opacity-75 transition-transform duration-150 group-hover:translate-x-0.5 group-hover:opacity-100 motion-reduce:transition-none"
                            />
                        ) : null}
                    </div>

                    <h3 className="group-hover:text-brand-x font-sans text-lg leading-snug font-semibold text-white transition-colors sm:text-xl">
                        {project.title}
                    </h3>

                    <p className="text-ink-muted text-sm leading-relaxed">
                        {project.summary}
                    </p>
                </div>

                {tags.length > 0 ? (
                    <ul className="flex flex-wrap gap-1.5 pt-1">
                        {tags.map((tag) => (
                            <li
                                key={tag}
                                className="rounded-md bg-white/[0.11] px-2 py-0.5 font-mono text-[11px] text-zinc-100 backdrop-blur-md"
                            >
                                {tag}
                            </li>
                        ))}
                    </ul>
                ) : null}
            </div>
        </>
    );
}

export function ProjectCard({ project, className = '' }: ProjectCardProps) {
    const safeHref = sanitizeExternalHref(project.link);
    const sharedClasses = `glass-panel glass-interactive group flex h-full flex-col overflow-hidden rounded-2xl ${className}`;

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
