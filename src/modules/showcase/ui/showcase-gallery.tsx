'use client';

import { useState } from 'react';
import {
    ARCHIVE_DISCIPLINES,
    type ArchiveDiscipline,
    type WorkEntry,
} from '@/modules/showcase/schemas';
import { BaseButton } from '@/shared/ui';
import { ProjectCard } from './project-card';

type ShowcaseGalleryProps = {
    projects: readonly WorkEntry[];
};

export function ShowcaseGallery({ projects }: ShowcaseGalleryProps) {
    const [activeDiscipline, setActiveDiscipline] =
        useState<ArchiveDiscipline>('All');

    const filteredProjects =
        activeDiscipline === 'All'
            ? projects
            : projects.filter(
                  (project) => project.discipline === activeDiscipline
              );

    return (
        <div className="space-y-8">
            <div
                role="group"
                aria-label="Filter projects by discipline"
                className="flex flex-wrap gap-2"
            >
                {ARCHIVE_DISCIPLINES.map((discipline) => {
                    const active = activeDiscipline === discipline;
                    return (
                        <button
                            key={discipline}
                            type="button"
                            aria-pressed={active}
                            onClick={() => setActiveDiscipline(discipline)}
                            className={`min-h-[38px] cursor-pointer rounded-[2px] border px-3.5 py-1.5 font-sans text-xs whitespace-nowrap transition-colors duration-150 motion-reduce:transition-none ${
                                active
                                    ? 'border-brand-accent bg-brand-primary text-white'
                                    : 'border-border-structural bg-surface-elevated text-ink-secondary hover:border-border-strong hover:text-white'
                            }`}
                        >
                            {discipline}
                        </button>
                    );
                })}
            </div>

            {filteredProjects.length > 0 ? (
                <div className="grid grid-cols-1 gap-6 sm:gap-8 md:grid-cols-2">
                    {filteredProjects.map((project) => (
                        <ProjectCard key={project.slug} project={project} />
                    ))}
                </div>
            ) : (
                <div
                    role="status"
                    className="glass-panel flex flex-col items-start gap-4 rounded-[2px] p-8"
                >
                    <p className="text-ink-secondary text-sm">
                        No projects match this filter.
                    </p>
                    <BaseButton
                        variant="ghost"
                        onClick={() => setActiveDiscipline('All')}
                    >
                        Show all projects
                    </BaseButton>
                </div>
            )}
        </div>
    );
}
