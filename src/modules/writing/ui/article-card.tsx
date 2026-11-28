import Image, { type StaticImageData } from 'next/image';
import denoVite from '@/assets/articles/deno-vite.webp';
import type { Article } from '@/modules/writing/schemas';
import { sanitizeExternalHref } from '@/shared/lib/urls';
import { SiteIcon } from '@/shared/ui';

const ARTICLE_THUMBS: Record<Article['thumbnail'], StaticImageData> = {
    denovite: denoVite,
};

type ArticleCardProps = {
    article: Article;
};

export function ArticleCard({ article }: ArticleCardProps) {
    const safeHref = sanitizeExternalHref(article.link);
    const thumbnail = ARTICLE_THUMBS[article.thumbnail];

    const body = (
        <>
            <div className="bg-base-x/80 relative aspect-[16/10] w-full shrink-0 overflow-hidden md:aspect-auto md:w-72 lg:w-80">
                <Image
                    src={thumbnail}
                    alt={article.title}
                    fill
                    sizes="(min-width: 768px) 320px, 100vw"
                    className="object-cover object-center transition-transform duration-300 ease-out group-hover:scale-[1.03] motion-reduce:transition-none motion-reduce:group-hover:scale-100"
                />
                <div
                    aria-hidden="true"
                    className="pointer-events-none absolute inset-0 bg-gradient-to-t from-black/55 via-transparent to-transparent"
                />
            </div>

            <div className="flex flex-1 flex-col justify-between gap-4 p-5 sm:p-6">
                <div className="space-y-2.5">
                    <div className="flex items-start justify-between gap-3">
                        <span className="text-ink-muted font-mono text-xs">
                            {article.postdate}
                        </span>
                        {safeHref ? (
                            <SiteIcon
                                name="arrow-up-right"
                                className="text-brand-y h-4 w-4 opacity-75 transition-transform duration-150 group-hover:translate-x-0.5 group-hover:opacity-100 motion-reduce:transition-none"
                            />
                        ) : null}
                    </div>

                    <h3 className="group-hover:text-brand-x font-sans text-lg leading-snug font-semibold text-white transition-colors sm:text-xl">
                        {article.title}
                    </h3>

                    <p className="text-ink-muted text-sm leading-relaxed">
                        {article.summary}
                    </p>
                </div>
            </div>
        </>
    );

    const classes =
        'glass-panel glass-interactive group flex flex-col items-stretch overflow-hidden rounded-2xl md:flex-row';

    if (!safeHref) {
        return <article className={classes}>{body}</article>;
    }

    return (
        <a
            href={safeHref}
            target="_blank"
            rel="noopener noreferrer"
            className={classes}
        >
            {body}
        </a>
    );
}
