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
import * as inquiryModule from '@/modules/inquiry/transport';
import { postJson } from '@/shared/lib/http';

describe('0003: Profile, Printable Credentials, and Accessible Inquiry', () => {
    beforeEach(() => {
        vi.restoreAllMocks();
    });

    it('[0003.R1] renders formal Portrait exclusively on About and Credential Sheets', () => {
        const { unmount: unmountAbout } = render(<AboutPage />);
        expect(screen.getByTestId('formal-portrait')).toBeInTheDocument();
        unmountAbout();

        const { unmount: unmountResume } = render(<ResumePage />);
        expect(screen.getByTestId('formal-portrait')).toBeInTheDocument();
        unmountResume();

        const { unmount: unmountBio } = render(<BioPage />);
        expect(screen.getByTestId('formal-portrait')).toBeInTheDocument();
        unmountBio();

        for (const view of [
            <HomePage key="home" />,
            <ProjectsPage key="projects" />,
            <ArticlesPage key="articles" />,
            <ContactPage key="contact" />,
        ]) {
            const { unmount } = render(view);
            expect(screen.queryByTestId('formal-portrait')).toBeNull();
            unmount();
        }
    });

    it('[0003.R3] blocks invalid Inquiry submission, focuses first invalid control, and keeps inputs on refusal', async () => {
        const submitSpy = vi
            .spyOn(inquiryModule, 'submitContactInquiry')
            .mockResolvedValue({
                ok: false,
                status: 502,
                message: 'Mail provider unavailable.',
            });

        render(<ContactForm />);

        const nameInput = screen.getByLabelText(/Name/i);
        const emailInput = screen.getByLabelText(/Email/i);
        const messageInput = screen.getByLabelText(/Message/i);
        const submitBtn = screen.getByRole('button', { name: /Send Message/i });

        expect(nameInput).toHaveAttribute('aria-invalid', 'false');
        expect(nameInput).not.toHaveAttribute('aria-describedby');

        fireEvent.click(submitBtn);
        expect(submitSpy).not.toHaveBeenCalled();
        expect(nameInput).toHaveAttribute('aria-invalid', 'true');
        expect(nameInput).toHaveAttribute(
            'aria-describedby',
            'contact-name-error'
        );
        expect(document.activeElement).toBe(nameInput);

        fireEvent.change(nameInput, { target: { value: 'Shakil Tester' } });
        fireEvent.change(emailInput, {
            target: { value: 'tester@example.com' },
        });
        fireEvent.change(messageInput, {
            target: { value: 'Checking portfolio contact relay submission.' },
        });

        fireEvent.click(submitBtn);

        await waitFor(() => {
            expect(submitSpy).toHaveBeenCalledTimes(1);
            expect(
                screen.getByText(/Mail provider unavailable/i)
            ).toBeInTheDocument();
        });
        expect(nameInput).toHaveValue('Shakil Tester');
        expect(emailInput).toHaveValue('tester@example.com');
    });

    it('[0003.R4] exports clean route titles without em-dashes', () => {
        const titles = [
            aboutMetadata.title,
            articlesMetadata.title,
            bioMetadata.title,
            contactMetadata.title,
            projectsMetadata.title,
            resumeMetadata.title,
        ];
        for (const title of titles) {
            expect(typeof title).toBe('string');
            expect(String(title)).not.toContain('—');
            expect(String(title)).not.toMatch(/developer portfolio/i);
        }
    });

    it('[0003.R6] links aria-describedby only while invalid and announces validation state cleanly', () => {
        render(<ContactForm />);

        const emailInput = screen.getByLabelText(/Email/i);
        expect(emailInput).toHaveAttribute('aria-invalid', 'false');
        expect(emailInput).not.toHaveAttribute('aria-describedby');

        fireEvent.change(emailInput, { target: { value: 'not-an-email' } });
        fireEvent.blur(emailInput);

        expect(emailInput).toHaveAttribute('aria-invalid', 'true');
        expect(emailInput).toHaveAttribute(
            'aria-describedby',
            'contact-email-error'
        );
        expect(
            screen.getByText(/Please provide a valid email address/i, {
                selector: '#contact-email-error',
            })
        ).toBeVisible();

        fireEvent.change(emailInput, {
            target: { value: 'valid@example.com' },
        });
        expect(emailInput).toHaveAttribute('aria-invalid', 'false');
        expect(emailInput).not.toHaveAttribute('aria-describedby');
    });

    it('[0003.R7] edge mail handler rejects invalid payloads and hides raw runtime errors', async () => {
        const fetchSpy = vi.spyOn(globalThis, 'fetch');
        const mod = await import('../../functions/api/contact.js');

        const badLengthReq = new Request(
            'https://shakilnwz.pages.dev/api/contact',
            {
                method: 'POST',
                headers: { 'Content-Type': 'application/json' },
                body: JSON.stringify({
                    name: 'A',
                    email: 'a@b.co',
                    message: 'short',
                }),
            }
        );
        const badRes = await mod.onRequestPost({
            request: badLengthReq,
            env: { RESEND_API_KEY: 're_test_secret_123' },
        });
        expect(badRes.status).toBe(400);
        expect(fetchSpy).not.toHaveBeenCalled();

        const malformedReq = new Request(
            'https://shakilnwz.pages.dev/api/contact',
            {
                method: 'POST',
                headers: { 'Content-Type': 'application/json' },
                body: '{invalid json',
            }
        );
        const errSpy = vi.spyOn(console, 'error').mockImplementation(() => {});
        const crashRes = await mod.onRequestPost({
            request: malformedReq,
            env: { RESEND_API_KEY: 're_test_secret_123' },
        });
        expect(crashRes.status).toBe(500);
        const crashJson = (await crashRes.json()) as { error: string };
        expect(crashJson.error).toBe('An unexpected error occurred.');
        expect(JSON.stringify(crashJson)).not.toContain('re_test_secret_123');
        expect(errSpy).toHaveBeenCalled();

        const nullBodyRes = await mod.onRequestPost({
            request: new Request('https://shakilnwz.pages.dev/api/contact', {
                method: 'POST',
                headers: { 'Content-Type': 'application/json' },
                body: 'null',
            }),
            env: { RESEND_API_KEY: 're_test_secret_123' },
        });
        expect(nullBodyRes.status).toBe(400);

        const missingKeyRes = await mod.onRequestPost({
            request: new Request('https://shakilnwz.pages.dev/api/contact', {
                method: 'POST',
                headers: { 'Content-Type': 'application/json' },
                body: JSON.stringify({
                    name: 'Shakil Nawaz',
                    email: 'shakil@example.com',
                    message: 'Checking missing API key guard.',
                }),
            }),
            env: {},
        });
        expect(missingKeyRes.status).toBe(500);

        fetchSpy.mockResolvedValueOnce(
            new Response('upstream failure', { status: 500 })
        );
        const upstreamFailRes = await mod.onRequestPost({
            request: new Request('https://shakilnwz.pages.dev/api/contact', {
                method: 'POST',
                headers: { 'Content-Type': 'application/json' },
                body: JSON.stringify({
                    name: 'Shakil Nawaz',
                    email: 'shakil@example.com',
                    message: 'Checking Resend non-OK 502 mapping.',
                }),
            }),
            env: { RESEND_API_KEY: 're_test_secret_123' },
        });
        expect(upstreamFailRes.status).toBe(502);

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

    it('renders route error and not-found fallback views cleanly', () => {
        const reset = vi.fn();
        render(<ErrorPage reset={reset} />);
        fireEvent.click(screen.getByRole('button', { name: /Try again/i }));
        expect(reset).toHaveBeenCalledTimes(1);

        render(<NotFound />);
        expect(
            screen.getByRole('heading', { name: /Page not found/i })
        ).toBeInTheDocument();
    });
});
