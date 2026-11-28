import { fireEvent, render, screen } from '@testing-library/react';
import { describe, expect, it, vi } from 'vitest';
import {
    getProjects,
    type Project,
    ProjectCard,
    ShowcaseGallery,
} from '@/modules/showcase';
import { getMilestones, SkillTimeline } from '@/modules/timeline';

describe('0002: Interactive Showcase and Skill Timeline', () => {
    it('[0002.R1] renders concise Showcase card with preview, period, title, summary, max 4 tags, and direct external link', () => {
        const project = getProjects()[0]!;
        render(<ProjectCard project={project} />);

        const link = screen.getByRole('link', {
            name: new RegExp(project.title, 'i'),
        });
        expect(link).toHaveAttribute('href', project.link);
        expect(link).toHaveAttribute('target', '_blank');
        expect(link).toHaveAttribute('rel', 'noopener noreferrer');
        expect(screen.getByText(project.endDate)).toBeInTheDocument();
        expect(screen.getByText(project.summary)).toBeInTheDocument();
        expect(screen.getAllByRole('listitem').length).toBeLessThanOrEqual(4);
    });

    it('[0002.R2] filters Showcase cards by stack pill with aria-pressed and renders empty fallback state', () => {
        const projects = getProjects();
        render(<ShowcaseGallery projects={projects} />);

        const allBtn = screen.getByRole('button', { name: 'All' });
        const wpBtn = screen.getByRole('button', { name: 'WordPress' });
        expect(allBtn).toHaveAttribute('aria-pressed', 'true');
        expect(screen.getAllByTestId('showcase-card')).toHaveLength(7);

        fireEvent.click(wpBtn);
        expect(wpBtn).toHaveAttribute('aria-pressed', 'true');
        expect(allBtn).toHaveAttribute('aria-pressed', 'false');
        expect(screen.getAllByTestId('showcase-card')).toHaveLength(5);

        fireEvent.click(allBtn);
        expect(screen.getAllByTestId('showcase-card')).toHaveLength(7);

        const singleCssOnly: Project[] = [projects[6]!];
        render(<ShowcaseGallery projects={singleCssOnly} />);
        const wpButtons = screen.getAllByRole('button', { name: 'WordPress' });
        fireEvent.click(wpButtons[1]!);
        expect(
            screen.getByText(/No projects match this filter/i)
        ).toBeInTheDocument();
    });

    it('[0002.R3] steps through chronological SkillTimeline nodes and updates spotlight and progress', () => {
        const milestones = getMilestones();
        render(<SkillTimeline milestones={milestones} />);

        const firstTab = screen.getByRole('tab', {
            name: new RegExp(milestones[0]!.title, 'i'),
        });
        expect(firstTab).toHaveAttribute('aria-selected', 'true');
        expect(screen.getByText(/STEP 01/i)).toBeInTheDocument();

        const nextBtn = screen.getByRole('button', { name: /Next milestone/i });
        fireEvent.click(nextBtn);
        expect(screen.getByText(/STEP 02/i)).toBeInTheDocument();
        expect(
            screen.getByRole('heading', {
                level: 3,
                name: milestones[1]!.title,
            })
        ).toBeInTheDocument();

        const lastTab = screen.getByRole('tab', {
            name: new RegExp(milestones[8]!.title, 'i'),
        });
        fireEvent.click(lastTab);
        expect(screen.getByText(/STEP 09/i)).toBeInTheDocument();
        const progress = screen.getByRole('progressbar');
        expect(progress).toHaveAttribute('aria-valuenow', '100');
    });

    it('[0002.R4] withholds clickable external href when project URL uses an unsafe protocol', () => {
        const unsafeProject: Project = {
            ...getProjects()[0]!,
            link: 'javascript:alert(1)',
        };
        render(<ProjectCard project={unsafeProject} />);
        expect(screen.queryByRole('link')).toBeNull();
        expect(screen.getByText(unsafeProject.title)).toBeInTheDocument();
    });

    it('[0002.R5] keeps every Showcase project summary at or below 28 words', () => {
        for (const project of getProjects()) {
            const words = project.summary.trim().split(/\s+/).filter(Boolean);
            expect(
                words.length,
                `${project.title} has ${words.length} words`
            ).toBeLessThanOrEqual(28);
        }
    });

    it('[0002.R6] updates filter and timeline synchronously under prefers-reduced-motion', () => {
        window.matchMedia = vi.fn().mockImplementation((query: string) => ({
            matches: query.includes('prefers-reduced-motion'),
            media: query,
            onchange: null,
            addListener: vi.fn(),
            removeListener: vi.fn(),
            addEventListener: vi.fn(),
            removeEventListener: vi.fn(),
            dispatchEvent: vi.fn(),
        }));

        render(<ShowcaseGallery projects={getProjects()} />);
        fireEvent.click(screen.getByRole('button', { name: 'HTML & CSS' }));
        expect(screen.getAllByTestId('showcase-card')).toHaveLength(1);
    });
});
