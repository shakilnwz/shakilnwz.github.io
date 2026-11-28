import fs from 'node:fs';
import path from 'node:path';
import { expect, test } from '@playwright/test';

test.describe('Architectural Monograph E2E', () => {
    test('renders Monograph Index cleanly with zero project cards, working Harmonic controls, and zero console errors', async ({
        page,
    }) => {
        const errors: string[] = [];
        page.on('console', (msg) => {
            if (msg.type() === 'error') errors.push(msg.text());
        });
        page.on('pageerror', (err) => errors.push(err.message));

        await page.goto('/');

        await expect(
            page.getByRole('heading', {
                level: 1,
                name: /Web interfaces engineered with physical precision/i,
            })
        ).toBeVisible();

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

        expect(errors).toEqual([]);
    });

    test('supports mobile Editorial Index Drawer and zero horizontal overflow at 320px', async ({
        page,
    }) => {
        await page.emulateMedia({ reducedMotion: 'reduce' });
        await page.setViewportSize({ width: 320, height: 740 });
        await page.goto('/');

        await expect(
            page.getByTestId('harmonic-static-fallback')
        ).toBeVisible();

        const overflow = await page.evaluate(
            () =>
                document.documentElement.scrollWidth >
                document.documentElement.clientWidth
        );
        expect(overflow).toBe(false);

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

    test('renders Work Archive, Field Notes detail route, Contact dispatch, and isolated print sheets', async ({
        page,
    }) => {
        await page.goto('/projects');
        await expect(page).toHaveTitle('Projects | Shakil Nawaz');
        await expect(page.getByText(/freeCodeCamp/i)).toHaveCount(0);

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
        const bodyBg = await page.evaluate(
            () => getComputedStyle(document.body).backgroundColor
        );
        expect(bodyBg).toBe('rgb(255, 255, 255)');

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
