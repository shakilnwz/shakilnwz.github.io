import { render, screen } from '@testing-library/react';
import { describe, expect, it, vi } from 'vitest';
import { EmblemMark, IdentityBar, SiteFooter } from '@/shared/ui';

vi.mock('next/navigation', () => ({
    usePathname: () => '/',
}));

describe('shared UI shell primitives', () => {
    it('renders the header emblem without any opaque white backing plate', () => {
        const { container } = render(<EmblemMark />);
        const svg = container.querySelector('svg');
        expect(svg).not.toBeNull();
        expect(container.querySelector('[fill="#ffffff"]')).toBeNull();
        expect(container.querySelector('[fill="#fff"]')).toBeNull();
    });

    it('renders the sticky identity bar navigation without prohibited copy', () => {
        render(<IdentityBar />);
        const nav = screen.getByRole('navigation', { name: 'Primary' });
        expect(nav).toBeInTheDocument();
        expect(screen.getByRole('link', { name: 'Projects' })).toHaveAttribute(
            'href',
            '/projects'
        );
        expect(screen.getByRole('link', { name: 'Contact' })).toHaveAttribute(
            'href',
            '/contact'
        );
        expect(document.body.textContent).not.toMatch(/Developer Portfolio/i);
    });

    it('renders social links with safe external attributes in site footer', () => {
        render(<SiteFooter />);
        const githubLink = screen.getByRole('link', { name: 'GitHub profile' });
        expect(githubLink).toHaveAttribute(
            'href',
            'https://github.com/shakilnwz'
        );
        expect(githubLink).toHaveAttribute('rel', 'noopener noreferrer');
    });
});
