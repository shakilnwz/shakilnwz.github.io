import { fireEvent, render, screen } from '@testing-library/react';
import { describe, expect, it, vi } from 'vitest';
import { SiteFooter, SiteHeader } from '@/shared/ui';

vi.mock('next/navigation', () => ({
    usePathname: () => '/',
}));

describe('Architectural Monograph UI shell', () => {
    it('[0004.R1] renders fixed-height header navigation with archive count and clean links', () => {
        render(<SiteHeader projectCount={7} />);
        const nav = screen.getByRole('navigation', { name: 'Primary' });
        expect(nav).toBeInTheDocument();
        expect(screen.getByTestId('header-route-indicator')).toHaveTextContent(
            'INDEX'
        );
        expect(screen.getByRole('link', { name: /Projects/i })).toHaveAttribute(
            'href',
            '/projects'
        );
        expect(screen.getByText('07')).toBeInTheDocument();
        expect(screen.getByRole('link', { name: 'Contact' })).toHaveAttribute(
            'href',
            '/contact'
        );
    });

    it('[0004.R2] opens mobile Editorial Index Drawer and closes on Escape', () => {
        render(<SiteHeader projectCount={7} />);
        const menuTrigger = screen.getByRole('button', { name: 'Menu' });
        fireEvent.click(menuTrigger);

        const dialog = screen.getByRole('dialog', { name: 'Site directory' });
        expect(dialog).toBeInTheDocument();

        fireEvent.keyDown(document, { key: 'Escape' });
        expect(
            screen.queryByRole('dialog', { name: 'Site directory' })
        ).toBeNull();
    });

    it('renders social links with safe external attributes in site footer', () => {
        render(<SiteFooter />);
        const githubLink = screen.getByRole('link', { name: /GitHub/i });
        expect(githubLink).toHaveAttribute(
            'href',
            'https://github.com/shakilnwz'
        );
        expect(githubLink).toHaveAttribute('rel', 'noopener noreferrer');
    });
});
