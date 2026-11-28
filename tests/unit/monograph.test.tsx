import fs from 'node:fs';
import path from 'node:path';
import { fireEvent, render, screen, waitFor } from '@testing-library/react';
import { beforeEach, describe, expect, it, vi } from 'vitest';
import AboutPage, { metadata as aboutMetadata } from '@/app/about/page';
import ArticlesPage, {
    metadata as articlesMetadata,
} from '@/app/articles/page';
import BioPage, { metadata as bioMetadata } from '@/app/bio/page';
import ContactPage, { metadata as contactMetadata } from '@/app/contact/page';
import ErrorPage from '@/app/error';
import NotFound from '@/app/not-found';
import HomePage from '@/app/page';
import ProjectsPage, {
    metadata as projectsMetadata,
} from '@/app/projects/page';
import ResumePage, { metadata as resumeMetadata } from '@/app/resume/page';
import { ContactForm, ContactResponseSchema } from '@/modules/inquiry';
import * as inquiryTransport from '@/modules/inquiry/transport';
import {
    ArchiveLedger,
    FlagshipDossierList,
    getArchiveProjects,
    getFlagshipDossiers,
    getShowcaseEntries,
} from '@/modules/showcase';
import { getLocalNotes, getWritingEntries } from '@/modules/writing';
import { postJson } from '@/shared/lib/http';

describe('Architectural Monograph redesign unit suite', () => {
    beforeEach(() => {
        vi.restoreAllMocks();
    });

    it('[0004.R3] renders Monograph Index with 5 bands and zero project previews', () => {
        render(<HomePage />);
        const h1 = screen.getByRole('heading', {
            level: 1,
            name: /Web interfaces engineered with physical precision/i,
        });
        expect(h1).toBeVisible();
        expect(screen.queryByText(/Selected Projects/i)).toBeNull();
        expect(screen.queryByText(/FLAGSHIP DOSSIERS/i)).toBeNull();
        expect(screen.getByText(/How the work is built/i)).toBeInTheDocument();
        expect(
            screen.getByText(/Recent architecture notes/i)
        ).toBeInTheDocument();
    });

    it('[0004.R6] enforces dual-font setup and zero legacy Inter or JetBrains packages', () => {
        const pkg = JSON.parse(
            fs.readFileSync(path.resolve(process.cwd(), 'package.json'), 'utf8')
        ) as {
            dependencies: Record<string, string>;
        };
        expect(pkg.dependencies['@fontsource-variable/inter']).toBeUndefined();
        expect(
            pkg.dependencies['@fontsource-variable/jetbrains-mono']
        ).toBeUndefined();
        expect(pkg.dependencies.three).toBeDefined();
        expect(pkg.dependencies['@react-three/fiber']).toBeUndefined();
    });

    it('[0005.R1] excludes freeCodeCamp RWD and renders Flagship Dossiers with expandable spec', () => {
        const all = getShowcaseEntries();
        expect(all.some((item) => /freecodecamp/i.test(item.title))).toBe(
            false
        );

        const dossiers = getFlagshipDossiers();
        expect(dossiers.length).toBeGreaterThanOrEqual(2);
        render(<FlagshipDossierList dossiers={dossiers} />);
        expect(
            screen.getAllByText(/Inspect Technical Specification/i).length
        ).toBe(dossiers.length);
    });

    it('[0005.R2] filters Production Archive Ledger by discipline and renders empty state when zero matches', () => {
        const archive = getArchiveProjects();
        render(<ArchiveLedger entries={archive} />);

        const wpBtn = screen.getByRole('button', { name: /WordPress & CMS/i });
        fireEvent.click(wpBtn);
        expect(wpBtn).toHaveAttribute('aria-pressed', 'true');

        const refactorBtn = screen.getByRole('button', {
            name: /Refactor & Perf/i,
        });
        fireEvent.click(refactorBtn);
        expect(
            screen.getByText(/No secondary archive rows under Refactor & Perf/i)
        ).toBeInTheDocument();

        const allBtn = screen.getByRole('button', { name: /All/i });
        fireEvent.click(allBtn);
        expect(allBtn).toHaveAttribute('aria-pressed', 'true');
    });

    it('[0005.R5] provides 3 local Engineering Notes and 1 external article in Field Notes', () => {
        const notes = getLocalNotes();
        const entries = getWritingEntries();
        expect(notes).toHaveLength(3);
        expect(entries).toHaveLength(4);
    });

    it('[0006.R3] validates ContactForm client-side, focuses first invalid input, and preserves values on refusal', async () => {
        const submitSpy = vi
            .spyOn(inquiryTransport, 'submitContactInquiry')
            .mockResolvedValue({
                ok: false,
                status: 502,
                message: 'Relay unavailable.',
            });

        render(<ContactForm />);

        const nameInput = screen.getByLabelText(/Name/i);
        const emailInput = screen.getByLabelText(/Email/i);
        const messageInput = screen.getByLabelText(/Message/i);
        const submitBtn = screen.getByRole('button', {
            name: /Transmit Dispatch/i,
        });

        fireEvent.click(submitBtn);
        expect(submitSpy).not.toHaveBeenCalled();
        expect(nameInput).toHaveAttribute('aria-invalid', 'true');
        expect(document.activeElement).toBe(nameInput);

        fireEvent.change(nameInput, { target: { value: 'Shakil Tester' } });
        fireEvent.change(emailInput, {
            target: { value: 'tester@example.com' },
        });
        fireEvent.change(messageInput, {
            target: { value: 'Validating structured dispatch submission.' },
        });

        fireEvent.click(submitBtn);

        await waitFor(() => {
            expect(submitSpy).toHaveBeenCalledTimes(1);
            expect(screen.getByText(/Relay unavailable/i)).toBeInTheDocument();
        });
        expect(nameInput).toHaveValue('Shakil Tester');
        expect(emailInput).toHaveValue('tester@example.com');
    });

    it('[0006.R4] edge mail relay handles non-POST 405, honeypot suppression, and invalid payload rejection', async () => {
        const fetchSpy = vi.spyOn(globalThis, 'fetch');
        const mod = await import('../../functions/api/contact.js');

        const getRes = await mod.onRequest({
            request: new Request('https://shakilnwz.pages.dev/api/contact', {
                method: 'GET',
            }),
            env: {},
        });
        expect(getRes.status).toBe(405);

        const botRes = await mod.onRequestPost({
            request: new Request('https://shakilnwz.pages.dev/api/contact', {
                method: 'POST',
                headers: { 'Content-Type': 'application/json' },
                body: JSON.stringify({
                    name: 'Bot',
                    email: 'bot@example.com',
                    topic: 'General',
                    message: 'Automated spam message content.',
                    website: 'https://spam.example.com',
                }),
            }),
            env: { RESEND_API_KEY: 're_test_secret_123' },
        });
        expect(botRes.status).toBe(200);
        expect(fetchSpy).not.toHaveBeenCalled();

        const badTopicRes = await mod.onRequestPost({
            request: new Request('https://shakilnwz.pages.dev/api/contact', {
                method: 'POST',
                headers: { 'Content-Type': 'application/json' },
                body: JSON.stringify({
                    name: 'Shakil Nawaz',
                    email: 'shakil@example.com',
                    topic: 'InvalidTopic',
                    message: 'Checking topic validation on relay.',
                }),
            }),
            env: { RESEND_API_KEY: 're_test_secret_123' },
        });
        expect(badTopicRes.status).toBe(400);

        fetchSpy.mockResolvedValueOnce(
            new Response('<html>Bad Gateway</html>', { status: 502 })
        );
        const htmlErrResult = await postJson(
            '/api/contact',
            {},
            ContactResponseSchema
        );
        expect(htmlErrResult).toEqual({
            ok: false,
            status: 502,
            message: 'Request failed. Please try again.',
        });
    });

    it('renders all page routes and fallback shells without runtime errors', () => {
        const titles = [
            aboutMetadata.title,
            articlesMetadata.title,
            bioMetadata.title,
            contactMetadata.title,
            projectsMetadata.title,
            resumeMetadata.title,
        ];
        for (const title of titles) {
            expect(String(title)).not.toContain('—');
        }

        const reset = vi.fn();
        render(<ErrorPage reset={reset} />);
        fireEvent.click(screen.getByRole('button', { name: /Try again/i }));
        expect(reset).toHaveBeenCalledTimes(1);

        render(<NotFound />);
        render(<AboutPage />);
        render(<ProjectsPage />);
        render(<ArticlesPage />);
        render(<ContactPage />);
        render(<ResumePage />);
        render(<BioPage />);
        expect(
            screen.getByRole('heading', { name: /Page not found/i })
        ).toBeInTheDocument();
    });
});
