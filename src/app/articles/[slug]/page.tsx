import type { Metadata } from 'next';
import { notFound } from 'next/navigation';
import {
    getLocalNoteBySlug,
    getLocalNotes,
    NoteDetailView,
} from '@/modules/writing';

export const dynamicParams = false;

export function generateStaticParams() {
    return getLocalNotes().map((note) => ({ slug: note.slug }));
}

type ArticleDetailPageProps = {
    params: Promise<{ slug: string }>;
};

export async function generateMetadata({
    params,
}: ArticleDetailPageProps): Promise<Metadata> {
    const { slug } = await params;
    const note = getLocalNoteBySlug(slug);
    if (!note) {
        return { title: 'Note Not Found' };
    }
    return {
        title: note.title,
        description: note.summary,
    };
}

export default async function ArticleDetailPage({
    params,
}: ArticleDetailPageProps) {
    const { slug } = await params;
    const note = getLocalNoteBySlug(slug);
    if (!note) {
        notFound();
    }
    return <NoteDetailView note={note} />;
}
