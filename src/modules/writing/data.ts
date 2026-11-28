import { z } from 'zod';
import rawArticles from '@/assets/articles.json';
import { type Article, ArticleSchema } from './schemas';

const ArticlesListSchema = z.array(ArticleSchema);
const cachedArticles: readonly Article[] = Object.freeze(
    ArticlesListSchema.parse(rawArticles)
);

export function getArticles(): readonly Article[] {
    return cachedArticles;
}
