import { expect, test } from '@playwright/test';

test.describe('0002: Interactive Showcase and Skill Timeline', () => {
    test(
        'filters Showcase gallery by stack pill and opens live links in a new tab',
        { tag: ['@0002.R1', '@0002.R2', '@0002.R4', '@0002.R5', '@0002.R6'] },
        async ({ page }) => {
            await page.goto('/projects');

            const cards = page.getByTestId('showcase-card');
            await expect(cards).toHaveCount(7);

            const wpButton = page.getByRole('button', { name: 'WordPress' });
            await wpButton.click();
            await expect(wpButton).toHaveAttribute('aria-pressed', 'true');
            await expect(cards).toHaveCount(5);

            const allButton = page.getByRole('button', { name: 'All' });
            await allButton.click();
            await expect(cards).toHaveCount(7);

            const firstLink = cards.first();
            await expect(firstLink).toHaveAttribute('target', '_blank');
            await expect(firstLink).toHaveAttribute(
                'rel',
                'noopener noreferrer'
            );
        }
    );

    test(
        'steps through Skill Timeline nodes and updates spotlight and progress',
        { tag: ['@0002.R3', '@0002.R6'] },
        async ({ page }) => {
            await page.emulateMedia({ reducedMotion: 'reduce' });
            await page.goto('/');

            const timeline = page.getByTestId('skill-timeline');
            await expect(timeline).toBeVisible();
            await expect(timeline.getByText(/STEP 01/i)).toBeVisible();

            await timeline
                .getByRole('button', { name: /Next milestone/i })
                .click();
            await expect(timeline.getByText(/STEP 02/i)).toBeVisible();

            const lastTab = timeline.getByRole('tab').last();
            await lastTab.click();
            await expect(lastTab).toHaveAttribute('aria-selected', 'true');
            await expect(timeline.getByRole('progressbar')).toHaveAttribute(
                'aria-valuenow',
                '100'
            );
        }
    );
});
