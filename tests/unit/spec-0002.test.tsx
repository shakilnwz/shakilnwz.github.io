import { fireEvent, render, screen } from '@testing-library/react';
import { describe, expect, it } from 'vitest';
import {
    getWorkEntries,
    ProjectCard,
    ShowcaseGallery,
    type WorkEntry,
} from '@/modules/showcase';

describe('Phase 1 transition: Showcase compatibility with WorkEntry tiers', () => {
    it('renders concise Showcase card with period, title, summary, max 4 tags, and direct external link', () => {
        const project = getWorkEntries()[0]!;
        render(<ProjectCard project={project} />);

        const link = screen.getByRole('link', {
            name: new RegExp(project.title, 'i'),
        });
        expect(link).toHaveAttribute('href', project.link);
        expect(link).toHaveAttribute('target', '_blank');
        expect(link).toHaveAttribute('rel', 'noopener noreferrer');
        expect(screen.getByText(project.period)).toBeInTheDocument();
        expect(screen.getByText(project.summary)).toBeInTheDocument();
        expect(screen.getAllByRole('listitem').length).toBeLessThanOrEqual(4);
    });

    it('filters WorkEntry cards by discipline with aria-pressed and renders empty fallback state', () => {
        const projects = getWorkEntries();
        render(<ShowcaseGallery projects={projects} />);

        const allBtn = screen.getByRole('button', { name: 'All' });
        const wpBtn = screen.getByRole('button', { name: 'WordPress & CMS' });
        expect(allBtn).toHaveAttribute('aria-pressed', 'true');
        expect(screen.getAllByTestId('showcase-card')).toHaveLength(7);

        fireEvent.click(wpBtn);
        expect(wpBtn).toHaveAttribute('aria-pressed', 'true');
        expect(allBtn).toHaveAttribute('aria-pressed', 'false');
        expect(screen.getAllByTestId('showcase-card')).toHaveLength(5);

        fireEvent.click(allBtn);
        expect(screen.getAllByTestId('showcase-card')).toHaveLength(7);

        const singleRefactorOnly: WorkEntry[] = [projects[0]!];
        render(<ShowcaseGallery projects={singleRefactorOnly} />);
        const wpButtons = screen.getAllByRole('button', {
            name: 'WordPress & CMS',
        });
        fireEvent.click(wpButtons[1]!);
        expect(
            screen.getByText(/No projects match this filter/i)
        ).toBeInTheDocument();
    });

    it('withholds clickable external href when project URL uses an unsafe protocol', () => {
        const unsafeProject: WorkEntry = {
            ...getWorkEntries()[0]!,
            link: 'javascript:alert(1)',
        };
        render(<ProjectCard project={unsafeProject} />);
        expect(screen.queryByRole('link')).toBeNull();
        expect(screen.getByText(unsafeProject.title)).toBeInTheDocument();
    });
});
