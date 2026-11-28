import fs from 'node:fs';
import path from 'node:path';
import { expect, test } from '@playwright/test';

function countPdfPages(pdfBuffer: Buffer): number {
    const raw = pdfBuffer.toString('latin1');
    const matches = raw.match(/\/Type\s*\/Page\b(?!s)/g);
    return matches ? matches.length : 0;
}

test.describe('Architectural Monograph E2E', () => {
    test('renders Monograph Index cleanly with zero project cards, immediate LCP h1, low CLS, and working Harmonic controls', async ({
        page,
    }) => {
        const errors: string[] = [];
        const glbRequests: string[] = [];
        page.on('console', (msg) => {
            if (msg.type() === 'error') errors.push(msg.text());
        });
        page.on('pageerror', (err) => errors.push(err.message));
        page.on('request', (req) => {
            if (req.url().endsWith('.glb')) glbRequests.push(req.url());
        });

        await page.addInitScript(() => {
            (window as unknown as { __clsScore?: number }).__clsScore = 0;
            const observer = new PerformanceObserver((list) => {
                for (const entry of list.getEntries()) {
                    const shift = entry as PerformanceEntry & {
                        value?: number;
                        hadRecentInput?: boolean;
                    };
                    if (
                        !shift.hadRecentInput &&
                        typeof shift.value === 'number'
                    ) {
                        (
                            window as unknown as { __clsScore: number }
                        ).__clsScore += shift.value;
                    }
                }
            });
            observer.observe({ type: 'layout-shift', buffered: true });
        });

        await page.goto('/');

        const h1 = page.getByRole('heading', {
            level: 1,
            name: /Web interfaces engineered with physical precision/i,
        });
        await expect(h1).toBeVisible();
        const h1Opacity = await h1.evaluate(
            (el) => getComputedStyle(el).opacity
        );
        expect(h1Opacity).toBe('1');

        await expect(page.getByText(/Selected Projects/i)).toHaveCount(0);
        await expect(page.getByText(/FLAGSHIP DOSSIERS/i)).toHaveCount(0);

        const contourBtn = page.getByRole('button', { name: '02 CONTOUR' });
        if (await contourBtn.isVisible()) {
            await contourBtn.click();
            await expect(contourBtn).toHaveAttribute('aria-pressed', 'true');
            const pauseBtn = page.getByRole('button', { name: 'PAUSE' });
            await pauseBtn.click();
            await expect(
                page.getByRole('button', { name: 'PLAY' })
            ).toBeVisible();
        }

        const cls = await page.evaluate(
            () => (window as unknown as { __clsScore?: number }).__clsScore ?? 0
        );
        expect(cls).toBeLessThanOrEqual(0.02);

        const fontFamilies = await page.evaluate(async () => {
            await document.fonts.ready;
            return Array.from(document.fonts).map((f) => f.family);
        });
        expect(fontFamilies.some((f) => /inter|jetbrains/i.test(f))).toBe(
            false
        );
        expect(glbRequests).toEqual([]);
        expect(errors).toEqual([]);
    });

    test('supports keyboard focus, mobile Editorial Index Drawer, and zero horizontal overflow from 320px to 1920px', async ({
        page,
    }) => {
        await page.emulateMedia({ reducedMotion: 'reduce' });

        await page.setViewportSize({ width: 1920, height: 1080 });
        for (const route of [
            '/',
            '/projects',
            '/about',
            '/articles',
            '/contact',
            '/resume',
            '/bio',
        ]) {
            await page.goto(route);
            const overflowWide = await page.evaluate(
                () =>
                    document.documentElement.scrollWidth >
                    document.documentElement.clientWidth
            );
            expect(overflowWide, `overflow at 1920px on ${route}`).toBe(false);
        }

        await page.goto('/');
        await page.keyboard.press('Tab');
        await page.keyboard.press('Tab');
        await expect(page.locator(':focus-visible')).toHaveCSS(
            'outline-color',
            'rgb(30, 58, 95)'
        );

        await page.setViewportSize({ width: 320, height: 740 });
        for (const route of [
            '/',
            '/projects',
            '/about',
            '/articles',
            '/contact',
            '/resume',
            '/bio',
        ]) {
            await page.goto(route);
            const overflowNarrow = await page.evaluate(
                () =>
                    document.documentElement.scrollWidth >
                    document.documentElement.clientWidth
            );
            expect(overflowNarrow, `overflow at 320px on ${route}`).toBe(false);
        }

        await page.goto('/');
        await expect(
            page.getByTestId('harmonic-static-fallback')
        ).toBeVisible();

        const menuBtn = page.getByRole('button', { name: 'Menu' });
        await menuBtn.click();
        await expect(
            page.getByRole('dialog', { name: 'Site directory' })
        ).toBeVisible();
        await page.keyboard.press('Escape');
        await expect(
            page.getByRole('dialog', { name: 'Site directory' })
        ).toHaveCount(0);
    });

    test('renders Work Archive, Field Notes detail route, Contact dispatch, and A4 Print-to-PDF parity', async ({
        page,
    }) => {
        await page.goto('/projects');
        await expect(page).toHaveTitle('Projects | Shakil Nawaz');
        await expect(page.getByText(/freeCodeCamp/i)).toHaveCount(0);

        const specToggle = page
            .getByText(/\+ Inspect Technical Specification/i)
            .first();
        await specToggle.click();
        await expect(page.getByText(/Rationale:/i).first()).toBeVisible();

        await page.goto('/articles');
        await expect(page).toHaveTitle('Field Notes | Shakil Nawaz');
        await page
            .getByRole('link', {
                name: /Dropping React Three Fiber for Vanilla Three\.js/i,
            })
            .click();
        await expect(
            page.getByRole('heading', {
                level: 1,
                name: /Dropping React Three Fiber for Vanilla Three\.js/i,
            })
        ).toBeVisible();

        await page.goto('/contact');
        await page.route('**/api/contact', async (route) => {
            await route.fulfill({
                status: 200,
                contentType: 'application/json',
                body: JSON.stringify({
                    success: true,
                    message: 'Your dispatch has been sent successfully.',
                }),
            });
        });
        await page.getByLabel(/Name/i).fill('Shakil Nawaz');
        await page.getByLabel(/Email/i).fill('shakil@example.com');
        await page
            .getByLabel(/Message/i)
            .fill('Testing structured dispatch flow end to end.');
        await page.getByRole('button', { name: /Transmit Dispatch/i }).click();
        await expect(
            page.getByText(/Your dispatch has been sent successfully/i)
        ).toBeVisible();

        await page.emulateMedia({ media: 'print' });

        await page.goto('/resume');
        await expect(page.getByRole('banner')).toBeHidden();
        const resumeBg = await page.evaluate(
            () => getComputedStyle(document.body).backgroundColor
        );
        expect(resumeBg).toBe('rgb(255, 255, 255)');
        const resumePdf = await page.pdf({
            format: 'A4',
            printBackground: true,
        });
        const resumePages = countPdfPages(resumePdf);
        expect(resumePages).toBeGreaterThanOrEqual(1);
        expect(resumePages).toBeLessThanOrEqual(2);

        await page.goto('/bio');
        await expect(page.getByRole('banner')).toBeHidden();
        const bioPdf = await page.pdf({
            format: 'A4',
            printBackground: true,
        });
        expect(countPdfPages(bioPdf)).toBe(1);

        const chunksDir = path.join(
            process.cwd(),
            'out',
            '_next',
            'static',
            'chunks'
        );
        if (fs.existsSync(chunksDir)) {
            const jsFiles = fs
                .readdirSync(chunksDir)
                .filter((f) => f.endsWith('.js'));
            for (const file of jsFiles) {
                const content = fs.readFileSync(
                    path.join(chunksDir, file),
                    'utf8'
                );
                expect(content).not.toContain('RESEND_API_KEY');
            }
        }
    });
});
