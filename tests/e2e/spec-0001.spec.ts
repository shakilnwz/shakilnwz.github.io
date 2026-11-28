import { expect, test } from '@playwright/test';

test.describe('0001: Interactive Stage and Landing Experience', () => {
    test(
        'renders Landing Canvas cleanly with Focus Selector, zero console errors, and restrained copy',
        { tag: ['@0001.R1', '@0001.R4', '@0001.R6', '@0001.R9', '@0001.R10'] },
        async ({ page }) => {
            const errors: string[] = [];
            page.on('console', (msg) => {
                if (msg.type() === 'error') errors.push(msg.text());
            });
            page.on('pageerror', (err) => errors.push(err.message));

            await page.goto('/');

            const hero = page.getByTestId('landing-canvas');
            await expect(hero).toBeVisible();
            await expect(
                hero.getByRole('heading', { level: 1, name: /Shakil Nawaz/i })
            ).toBeVisible();
            await expect(hero.locator('img[src*="avatar"]')).toHaveCount(0);

            const backendTab = hero.getByRole('tab', { name: 'Backend' });
            await backendTab.focus();
            await backendTab.press('Enter');
            await expect(backendTab).toHaveAttribute('aria-selected', 'true');
            await expect(
                hero.getByText(
                    /Typed API endpoints and structured server logic/i
                )
            ).toBeVisible();

            await backendTab.press('ArrowRight');
            await expect(
                hero.getByRole('tab', { name: 'WordPress' })
            ).toHaveAttribute('aria-selected', 'true');

            const bodyText = await page.locator('body').innerText();
            expect(bodyText).not.toContain('—');
            expect(bodyText).not.toMatch(/developer portfolio/i);

            const nonNavWordCount = await hero.evaluate((el) => {
                const clone = el.cloneNode(true) as HTMLElement;
                clone
                    .querySelectorAll('a, nav, [role="tablist"]')
                    .forEach((n) => n.remove());
                return (clone.textContent ?? '')
                    .trim()
                    .split(/\s+/)
                    .filter(Boolean).length;
            });
            expect(nonNavWordCount).toBeLessThanOrEqual(65);
            expect(errors).toEqual([]);
        }
    );

    test(
        'morphs IdentityBar on scroll and falls back cleanly at 390px and reduced motion',
        { tag: ['@0001.R2', '@0001.R3', '@0001.R5', '@0001.R7'] },
        async ({ page }) => {
            await page.emulateMedia({ reducedMotion: 'reduce' });
            await page.setViewportSize({ width: 390, height: 844 });
            await page.goto('/');

            const overflow = await page.evaluate(
                () =>
                    document.documentElement.scrollWidth >
                    document.documentElement.clientWidth
            );
            expect(overflow).toBe(false);

            await page.evaluate(() => window.scrollTo(0, 240));
            const headerShell = page.locator('header > div').first();
            await expect(headerShell).toHaveClass(/max-w-\[600px\]/);
        }
    );
});
