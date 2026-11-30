import { render, screen } from '@testing-library/react';
import { describe, expect, test } from 'vitest';
import { SiteHeader } from '@/components/SiteHeader';
import { mainNav } from '@/data/navigation';

describe('SiteHeader', () => {
  test('exposes the primary routes in desktop and native mobile navigation', () => {
    const { container } = render(<SiteHeader />);
    const navigations = screen.getAllByRole('navigation');
    expect(navigations.length).toBe(1);

    const details = container.querySelector('details.mobile-menu');
    expect(details).not.toBeNull();

    const mobileLinks = Array.from(details!.querySelectorAll('a'));
    mainNav.forEach((item) => {
      expect(
        mobileLinks.some((link) => link.getAttribute('href') === item.href),
      ).toBe(true);
    });

    expect(
      screen
        .getByRole('link', { name: 'Priyanshu Chawda home' })
        .getAttribute('href'),
    ).toBe('/');
    expect(screen.getByText('Menu')).toBeDefined();
  });
});
