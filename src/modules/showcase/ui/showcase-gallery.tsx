'use client';

import { useRef, useState } from 'react';
import { flushSync } from 'react-dom';
import { classifyProjectCategory } from '@/modules/showcase/data';
import {
    type Project,
    PROJECT_CATEGORIES,
    type ProjectCategory,
} from '@/modules/showcase/schemas';
import { Flip, gsap } from '@/shared/lib/gsap';
import { BaseButton } from '@/shared/ui';
import { ProjectCard } from './project-card';

type ShowcaseGalleryProps = {
    projects: readonly Project[];
};

export function ShowcaseGallery({ projects }: ShowcaseGalleryProps) {
    const [activeCategory, setActiveCategory] =
        useState<ProjectCategory>('All');
    const gridRef = useRef<HTMLDivElement>(null);

    const filteredProjects =
        activeCategory === 'All'
            ? projects
            : projects.filter(
                  (project) =>
                      classifyProjectCategory(project) === activeCategory
              );

    const selectCategory = (category: ProjectCategory) => {
        if (category === activeCategory) return;

        const reduced =
            typeof window !== 'undefined' &&
            window.matchMedia('(prefers-reduced-motion: reduce)').matches;
        const gridEl = gridRef.current;

        if (reduced || !gridEl) {
            setActiveCategory(category);
            return;
        }

        const cards = gridEl.querySelectorAll('[data-testid="showcase-card"]');
        const state = Flip.getState(cards);
        flushSync(() => {
            setActiveCategory(category);
        });

        Flip.from(state, {
            duration: 0.35,
            ease: 'power3.out',
            stagger: 0.03,
            absolute: false,
            onEnter: (elements) =>
                gsap.fromTo(
                    elements,
                    { autoAlpha: 0, scale: 0.96 },
                    { autoAlpha: 1, scale: 1, duration: 0.3 }
                ),
            onLeave: (elements) =>
                gsap.to(elements, { autoAlpha: 0, scale: 0.96, duration: 0.2 }),
        });
    };

    return (
        <div className="space-y-8">
            <div
                role="group"
                aria-label="Filter projects by stack"
                className="flex flex-wrap gap-2"
            >
                {PROJECT_CATEGORIES.map((category) => {
                    const active = activeCategory === category;
                    return (
                        <button
                            key={category}
                            type="button"
                            aria-pressed={active}
                            onClick={() => selectCategory(category)}
                            className={`min-h-[38px] cursor-pointer rounded-xl px-3.5 py-1.5 font-mono text-xs whitespace-nowrap transition-colors duration-150 motion-reduce:transition-none ${
                                active
                                    ? 'border border-white/[0.22] bg-white/[0.16] text-white'
                                    : 'text-ink-muted border border-white/[0.08] bg-white/[0.04] hover:bg-white/[0.09] hover:text-white'
                            }`}
                        >
                            {category}
                        </button>
                    );
                })}
            </div>

            {filteredProjects.length > 0 ? (
                <div
                    ref={gridRef}
                    className="grid grid-cols-1 gap-6 sm:gap-8 md:grid-cols-2"
                >
                    {filteredProjects.map((project) => (
                        <ProjectCard key={project.link} project={project} />
                    ))}
                </div>
            ) : (
                <div
                    role="status"
                    className="glass-panel flex flex-col items-start gap-4 rounded-2xl p-8"
                >
                    <p className="text-ink-muted text-sm">
                        No projects match this filter.
                    </p>
                    <BaseButton
                        variant="glass"
                        onClick={() => selectCategory('All')}
                    >
                        Show all projects
                    </BaseButton>
                </div>
            )}
        </div>
    );
}
