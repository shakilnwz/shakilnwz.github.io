import fs from 'node:fs';
import path from 'node:path';
import { expect, test } from '@playwright/test';

test.describe('0003: Profile, Printable Credentials, and Accessible Inquiry', () => {
    test(
        'enforces Portrait exclusivity, loaded images, and clean route titles',
        { tag: ['@0003.R1', '@0003.R4', '@0003.R5'] },
        async ({ page }) => {
            await page.goto('/about');
            await expect(page).toHaveTitle('About | Shakil Nawaz');
            const aboutPortrait = page.getByTestId('formal-portrait');
            await expect(aboutPortrait).toBeVisible();
            const aboutNaturalWidth = await aboutPortrait.evaluate(
                (img: HTMLImageElement) => img.naturalWidth
            );
            expect(aboutNaturalWidth).toBeGreaterThan(0);

            await page.goto('/articles');
            await expect(page).toHaveTitle('Articles | Shakil Nawaz');
            await expect(page.getByTestId('formal-portrait')).toHaveCount(0);
            const articleThumb = page.locator('article img, a img').first();
            await expect(articleThumb).toBeVisible();
            const thumbWidth = await articleThumb.evaluate(
                (img: HTMLImageElement) => img.naturalWidth
            );
            expect(thumbWidth).toBeGreaterThan(0);

            await page.goto('/');
            await expect(page.getByTestId('formal-portrait')).toHaveCount(0);

            await page.goto('/projects');
            await expect(page).toHaveTitle('Projects | Shakil Nawaz');
            await expect(page.getByTestId('formal-portrait')).toHaveCount(0);
        }
    );

    test(
        'renders light-ink A4 print layout with sticky chrome and 3D stage hidden',
        { tag: ['@0003.R2', '@0003.R4', '@0003.R5'] },
        async ({ page }) => {
            await page.emulateMedia({ media: 'print' });

            await page.goto('/resume');
            await expect(page).toHaveTitle('Resume | Shakil Nawaz');
            await expect(page.getByTestId('formal-portrait')).toBeVisible();
            await expect(page.getByRole('banner')).toBeHidden();

            const bodyBg = await page.evaluate(
                () => getComputedStyle(document.body).backgroundColor
            );
            expect(bodyBg).toBe('rgb(255, 255, 255)');

            await page.goto('/bio');
            await expect(page).toHaveTitle('Biodata | Shakil Nawaz');
            await expect(page.getByTestId('formal-portrait')).toBeVisible();
            await expect(page.getByRole('banner')).toBeHidden();
        }
    );

    test(
        'validates Inquiry Form, preserves values on refusal, and emits zero secret leaks',
        { tag: ['@0003.R3', '@0003.R6', '@0003.R7'] },
        async ({ page }) => {
            await page.goto('/contact');
            await expect(page).toHaveTitle('Contact | Shakil Nawaz');

            let requestCount = 0;
            await page.route('**/api/contact', async (route) => {
                requestCount += 1;
                if (requestCount === 1) {
                    await route.fulfill({
                        status: 502,
                        contentType: 'application/json',
                        body: JSON.stringify({
                            error: 'Relay temporarily unavailable.',
                        }),
                    });
                    return;
                }
                await route.fulfill({
                    status: 200,
                    contentType: 'application/json',
                    body: JSON.stringify({
                        success: true,
                        message: 'Your message has been sent successfully!',
                    }),
                });
            });

            await page.getByRole('button', { name: /Send Message/i }).click();
            expect(requestCount).toBe(0);

            const nameField = page.getByLabel(/Name/i);
            await expect(nameField).toHaveAttribute('aria-invalid', 'true');
            await expect(nameField).toBeFocused();

            await nameField.fill('Shakil Nawaz');
            await page.getByLabel(/Email/i).fill('shakil@example.com');
            await page
                .getByLabel(/Message/i)
                .fill('Hello, reaching out regarding an engineering role.');

            await page.getByRole('button', { name: /Send Message/i }).click();
            await expect(
                page.getByText(/Relay temporarily unavailable/i)
            ).toBeVisible();
            await expect(nameField).toHaveValue('Shakil Nawaz');

            await page.getByRole('button', { name: /Send Message/i }).click();
            await expect(
                page.getByText(/Your message has been sent successfully/i)
            ).toBeVisible();

            // Verify RESEND_API_KEY does not appear in any exported client JS bundle.
            const chunksDir = path.join(
                process.cwd(),
                'out',
                '_next',
                'static',
                'chunks'
            );
            if (fs.existsSync(chunksDir)) {
                const files = fs
                    .readdirSync(chunksDir)
                    .filter((f) => f.endsWith('.js'));
                for (const file of files) {
                    const content = fs.readFileSync(
                        path.join(chunksDir, file),
                        'utf8'
                    );
                    expect(content).not.toContain('RESEND_API_KEY');
                }
            }
        }
    );
});
