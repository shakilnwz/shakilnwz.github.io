import { FocusSelector, getFocusTracks } from '@/modules/profile';
import { getWorkEntries, ProjectCard } from '@/modules/showcase';
import { ArticleCard, getFeaturedFieldNotes } from '@/modules/writing';
import { BaseButton, GlassPill, SectionFrame } from '@/shared/ui';
import { HomeStageChoreography } from './_components/home-stage-choreography';

const STACK_PILLS = ['Next.js', 'TypeScript', 'WordPress', 'Laravel'] as const;

export default function HomePage() {
    const focusTracks = getFocusTracks();
    const featuredProjects = getWorkEntries().slice(0, 4);
    const notes = getFeaturedFieldNotes(3);

    return (
        <HomeStageChoreography>
            <SectionFrame wide>
                <div
                    data-testid="landing-canvas"
                    className="grid min-h-[72vh] items-center gap-10 py-8 lg:grid-cols-12 lg:gap-12"
                >
                    <div className="space-y-6 lg:col-span-7">
                        <div className="flex flex-wrap gap-2">
                            {STACK_PILLS.map((tag) => (
                                <GlassPill key={tag} className="font-mono">
                                    {tag}
                                </GlassPill>
                            ))}
                        </div>

                        <h1 className="font-sans text-4xl font-semibold tracking-tight text-white sm:text-6xl">
                            Shakil Nawaz
                        </h1>

                        <p className="text-ink-muted max-w-xl text-base leading-relaxed sm:text-lg">
                            Full-stack engineer crafting responsive interfaces,
                            PHP systems, and real-time 3D web experiences.
                        </p>

                        <nav
                            aria-label="Primary actions"
                            className="flex flex-wrap gap-3 pt-1"
                        >
                            <BaseButton href="/projects">Projects</BaseButton>
                            <BaseButton variant="glass" href="/contact">
                                Contact
                            </BaseButton>
                            <BaseButton variant="ghost" href="/about">
                                About
                            </BaseButton>
                        </nav>
                    </div>

                    <div className="lg:col-span-5">
                        <FocusSelector tracks={focusTracks} />
                    </div>
                </div>
            </SectionFrame>

            <SectionFrame
                title="Selected Projects"
                subtitle="Shipped production interfaces, theme refactors, and interactive web builds."
            >
                <div className="space-y-8">
                    <div className="grid grid-cols-1 gap-6 sm:gap-8 md:grid-cols-2">
                        {featuredProjects.map((project) => (
                            <ProjectCard key={project.slug} project={project} />
                        ))}
                    </div>
                    <div className="flex justify-end">
                        <BaseButton variant="glass" href="/projects">
                            All Projects
                        </BaseButton>
                    </div>
                </div>
            </SectionFrame>

            <SectionFrame
                title="Writing"
                subtitle="Notes on tooling experiments, front-end builds, and architecture."
            >
                <div className="space-y-6">
                    {notes.map((note) => (
                        <ArticleCard key={note.slug} article={note} />
                    ))}
                    <div className="flex justify-end">
                        <BaseButton variant="glass" href="/articles">
                            All Articles
                        </BaseButton>
                    </div>
                </div>
            </SectionFrame>
        </HomeStageChoreography>
    );
}
