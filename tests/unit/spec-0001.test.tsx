import fs from 'node:fs';
import path from 'node:path';
import { act, fireEvent, render, screen } from '@testing-library/react';
import { beforeEach, describe, expect, it, vi } from 'vitest';
import HomePage from '@/app/page';
import { FocusSelector, getFocusTracks } from '@/modules/profile';
import * as stageModule from '@/shared/stage';
import { publishLogoEmerge } from '@/shared/stage/stage-store';
import { IdentityBar } from '@/shared/ui';

vi.mock('next/navigation', () => ({
    usePathname: () => '/',
}));

describe('0001: Interactive Stage and Landing Experience', () => {
    beforeEach(() => {
        vi.restoreAllMocks();
        Object.defineProperty(window, 'scrollY', {
            writable: true,
            configurable: true,
            value: 0,
        });
        publishLogoEmerge(0);
    });

    it('[0001.R1] renders Landing Canvas without inline Emblem or Portrait', () => {
        render(<HomePage />);
        const hero = screen.getByTestId('landing-canvas');
        expect(hero).toBeInTheDocument();
        expect(
            screen.getByRole('heading', { level: 1, name: /Shakil Nawaz/i })
        ).toBeInTheDocument();
        expect(
            hero.querySelector('img[alt*="Shakil" i], img[src*="avatar"]')
        ).toBeNull();
        expect(hero.querySelector('[data-emblem="inline"]')).toBeNull();
        expect(
            screen.getByRole('tablist', { name: /Engineering focus/i })
        ).toBeInTheDocument();
    });

    it('[0001.R2] morphs IdentityBar into sticky centered pill on scroll and expands at top', () => {
        render(<IdentityBar />);
        const header = screen.getByRole('banner');
        const shell = header.firstElementChild;
        expect(shell?.className).toContain('max-w-[1360px]');

        act(() => {
            Object.defineProperty(window, 'scrollY', {
                writable: true,
                configurable: true,
                value: 140,
            });
            window.dispatchEvent(new Event('scroll'));
        });
        expect(shell?.className).toContain('max-w-[600px]');
        expect(shell?.className).toContain('rounded-full');

        act(() => {
            Object.defineProperty(window, 'scrollY', {
                writable: true,
                configurable: true,
                value: 0,
            });
            window.dispatchEvent(new Event('scroll'));
        });
        expect(shell?.className).toContain('max-w-[1360px]');
    });

    it('[0001.R3] fades header EmblemMark as 3D Mark emerges from IdentityBar', () => {
        const { container } = render(<IdentityBar />);
        const svg = container.querySelector('header svg');
        expect(svg?.getAttribute('class')).toContain('opacity-100');

        act(() => {
            publishLogoEmerge(0.5);
        });
        expect(svg?.getAttribute('class')).toContain('opacity-0');

        act(() => {
            publishLogoEmerge(0);
        });
        expect(svg?.getAttribute('class')).toContain('opacity-100');
    });

    it('[0001.R4] switches FocusSelector tabs with keyboard/click and pulses Contour Field', () => {
        const pulseSpy = vi
            .spyOn(stageModule, 'triggerFieldPulse')
            .mockImplementation(() => {});
        const tracks = getFocusTracks();
        render(<FocusSelector tracks={tracks} />);

        const frontendTab = screen.getByRole('tab', { name: 'Frontend' });
        const backendTab = screen.getByRole('tab', { name: 'Backend' });
        const wordpressTab = screen.getByRole('tab', { name: 'WordPress' });

        expect(frontendTab).toHaveAttribute('aria-selected', 'true');
        expect(backendTab).toHaveAttribute('aria-selected', 'false');

        fireEvent.click(backendTab);
        expect(backendTab).toHaveAttribute('aria-selected', 'true');
        expect(frontendTab).toHaveAttribute('aria-selected', 'false');
        expect(screen.getByText(tracks[1]!.headline)).toBeVisible();
        expect(pulseSpy).toHaveBeenCalledWith(
            tracks[1]!.pulseOrigin[0],
            tracks[1]!.pulseOrigin[1]
        );

        fireEvent.keyDown(backendTab, { key: 'ArrowRight' });
        expect(wordpressTab).toHaveAttribute('aria-selected', 'true');
        expect(screen.getByText(tracks[2]!.headline)).toBeVisible();
    });

    it('[0001.R5] renders readable FocusSelector and Landing Canvas under reduced motion without errors', () => {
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

        render(<HomePage />);
        expect(
            screen.getByRole('tablist', { name: /Engineering focus/i })
        ).toBeInTheDocument();
        expect(
            screen.getByRole('heading', { level: 1, name: /Shakil Nawaz/i })
        ).toBeInTheDocument();
    });

    it('[0001.R6] keeps Landing Canvas copy within 65 non-navigation words', () => {
        render(<HomePage />);
        const hero = screen.getByTestId('landing-canvas');
        const clone = hero.cloneNode(true) as HTMLElement;
        clone.querySelectorAll('a, nav, [role="tablist"]').forEach((el) => {
            el.remove();
        });
        const words = (clone.textContent ?? '')
            .trim()
            .split(/\s+/)
            .filter(Boolean);
        expect(words.length).toBeLessThanOrEqual(65);
    });

    it('[0001.R8] locks lightweight vanilla Three.js runtime without heavier R3F wrapper packages', () => {
        const pkg = JSON.parse(
            fs.readFileSync(path.resolve(process.cwd(), 'package.json'), 'utf8')
        ) as {
            dependencies: Record<string, string>;
        };
        expect(pkg.dependencies.three).toBeDefined();
        expect(pkg.dependencies['@react-three/fiber']).toBeUndefined();
        expect(pkg.dependencies['@react-three/drei']).toBeUndefined();
    });

    it('[0001.R10] enforces zero em-dashes, zero developer-portfolio brags, and zero wide tracking on Landing Canvas', () => {
        const { container } = render(<HomePage />);
        const text = container.textContent ?? '';
        expect(text).not.toContain('—');
        expect(text).not.toMatch(/developer portfolio/i);
        expect(container.querySelector('.tracking-widest')).toBeNull();
    });
});
