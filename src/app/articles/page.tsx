import type { Metadata } from 'next';
import { ArticleCard, getArticles } from '@/modules/writing';
import { SectionFrame } from '@/shared/ui';

export const metadata: Metadata = {
    title: 'Articles',
};

export default function ArticlesPage() {
    const articles = getArticles();

    return (
        <SectionFrame wide>
            <div className="space-y-8 sm:space-y-12">
                <div className="max-w-2xl space-y-3">
                    <h1 className="font-sans text-4xl font-semibold tracking-tight text-white sm:text-5xl">
                        Articles
                    </h1>
                    <p className="text-ink-muted text-sm leading-relaxed sm:text-base">
                        Technical write-ups and experiments on front-end build
                        tooling, styling, and JavaScript runtimes.
                    </p>
                </div>

                <div className="space-y-6">
                    {articles.map((article) => (
                        <ArticleCard key={article.link} article={article} />
                    ))}
                </div>
            </div>
        </SectionFrame>
    );
}
