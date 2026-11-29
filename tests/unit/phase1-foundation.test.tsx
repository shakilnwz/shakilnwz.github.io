import fs from 'node:fs';
import path from 'node:path';
import { render } from '@testing-library/react';
import { describe, expect, it } from 'vitest';
import {
    getBiodataContent,
    getCapabilities,
    getCareerTrajectory,
    getOperatingPrinciples,
    getPracticeTelemetry,
    getResumeContent,
} from '@/modules/profile';
import {
    getArchiveProjects,
    getFlagshipDossiers,
    getWorkEntries,
} from '@/modules/showcase';
import { getFieldNotes, getLocalFieldNotes } from '@/modules/writing';
import { EmblemMark } from '@/shared/ui';

describe('Phase 1 Foundation: Design System, Emblem, and Datasets', () => {
    it('[0004.R5] renders EmblemMark with exact 45x40 chevron-and-blade paths in dark and brand variants', () => {
        const { container: darkWrap } = render(<EmblemMark variant="dark" />);
        const darkSvg = darkWrap.querySelector('svg');
        const darkPaths = darkWrap.querySelectorAll('path');
        expect(darkSvg).toHaveAttribute('viewBox', '0 0 45 40');
        expect(darkPaths).toHaveLength(2);
        expect(darkPaths[0]).toHaveAttribute('fill', '#CAD2FF');
        expect(darkPaths[1]).toHaveAttribute('fill', '#7287FD');

        const { container: brandWrap } = render(<EmblemMark variant="brand" />);
        const brandPaths = brandWrap.querySelectorAll('path');
        expect(brandPaths[0]).toHaveAttribute('fill', '#0E2F73');
        expect(brandPaths[1]).toHaveAttribute('fill', '#7287FD');
    });

    it('[0004.R5] locks preserved obsidian tokens, two-font system, and zero backdrop-blur in globals.css', () => {
        const css = fs.readFileSync(
            path.resolve(process.cwd(), 'src/app/globals.css'),
            'utf8'
        );
        expect(css).toContain('--color-surface-canvas: #000000;');
        expect(css).toContain('--color-surface-elevated: #09090b;');
        expect(css).toContain('--color-brand-primary: #0e2f73;');
        expect(css).toContain('--color-brand-accent: #7287fd;');
        expect(css).toContain('--color-brand-highlight: #cad2ff;');
        expect(css).toMatch(/--font-mono:\s*var\(--font-space-grotesk\)/);
        expect(css).not.toContain('backdrop-blur');
        expect(css).not.toContain('Inter');
        expect(css).not.toContain('JetBrains');
    });

    it('[0005.R1] [0005.R6] separates Work Archive into flagship and archive tiers without freeCodeCamp', () => {
        const all = getWorkEntries();
        const flagships = getFlagshipDossiers();
        const archives = getArchiveProjects();

        expect(all).toHaveLength(7);
        expect(flagships).toHaveLength(3);
        expect(archives).toHaveLength(4);
        expect(
            all.some((item) => /freecodecamp/i.test(item.title + item.link))
        ).toBe(false);
    });

    it('[0005.R4] [0005.R6] validates Field Notes with 3 local static notes and 1 external LinkedIn note', () => {
        const notes = getFieldNotes();
        const localNotes = getLocalFieldNotes();

        expect(notes).toHaveLength(4);
        expect(localNotes).toHaveLength(3);
        expect(notes.filter((entry) => entry.kind === 'external')).toHaveLength(
            1
        );
    });

    it('[0006.R1] provides 3-row reverse-chronological CareerTrajectory, Telemetry, Capabilities, and updated 2026 credentials', () => {
        const telemetry = getPracticeTelemetry();
        const capabilities = getCapabilities();
        const trajectory = getCareerTrajectory();
        const principles = getOperatingPrinciples();
        const resume = getResumeContent();
        const biodata = getBiodataContent();

        expect(telemetry).toHaveLength(4);
        expect(capabilities).toHaveLength(3);
        expect(trajectory).toHaveLength(3);
        expect(principles).toHaveLength(4);
        expect(trajectory[0]?.organization).toBe('Genforge LLC');
        expect(JSON.stringify(trajectory)).not.toMatch(/currently learning/i);
        expect(resume.workExp[0]?.company).toBe('Genforge LLC');
        expect(biodata.workHistory[1]?.enddate).toBe('January 2026');
    });
});
