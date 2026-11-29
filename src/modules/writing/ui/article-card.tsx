import type { FieldNoteEntry } from '@/modules/writing/schemas';
import { sanitizeExternalHref } from '@/shared/lib/urls';
import { SiteIcon } from '@/shared/ui';

type ArticleCardProps = {
    article: FieldNoteEntry;
};

function NoteBody({
    article,
    isExternal,
}: {
    article: FieldNoteEntry;
    isExternal: boolean;
}) {
    return (
        <div className="flex flex-1 flex-col justify-between gap-4 p-5 sm:p-6">
            <div className="space-y-2.5">
                <div className="flex items-start justify-between gap-3">
                    <div className="flex flex-wrap items-center gap-2">
                        <span className="tech-index text-ink-muted">
                            {article.date}
                        </span>
                        <span className="code-chip text-[11px]">
                            {article.topicTag}
                        </span>
                    </div>
                    {isExternal ? (
                        <SiteIcon
                            name="arrow-up-right"
                            className="text-brand-accent h-4 w-4 opacity-80 transition-transform duration-150 group-hover:translate-x-0.5 group-hover:opacity-100 motion-reduce:transition-none"
                        />
                    ) : (
                        <span className="tech-index text-brand-highlight">
                            {article.readTime}
                        </span>
                    )}
                </div>

                <h3 className="group-hover:text-brand-highlight font-sans text-lg leading-snug font-semibold text-white transition-colors sm:text-xl">
                    {article.title}
                </h3>

                <p className="text-ink-secondary text-sm leading-relaxed">
                    {article.summary}
                </p>
            </div>
        </div>
    );
}

export function ArticleCard({ article }: ArticleCardProps) {
    const classes =
        'glass-panel glass-interactive group flex flex-col overflow-hidden rounded-[2px]';

    if (article.kind === 'external') {
        const safeHref = sanitizeExternalHref(article.href);
        if (!safeHref) {
            return (
                <article className={classes}>
                    <NoteBody article={article} isExternal={false} />
                </article>
            );
        }

        return (
            <a
                href={safeHref}
                target="_blank"
                rel="noopener noreferrer"
                className={classes}
            >
                <NoteBody article={article} isExternal />
            </a>
        );
    }

    return (
        <article className={classes}>
            <NoteBody article={article} isExternal={false} />
        </article>
    );
}
