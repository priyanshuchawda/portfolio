import { render, screen } from '@testing-library/react';
import { describe, expect, test } from 'vitest';
import Home, { metadata as homeMetadata } from '../app/page';
import AboutPage, { metadata as aboutMetadata } from '../app/about/page';
import { ProjectDetail } from '@/components/ProjectDetail';
import { ProjectStudy } from '@/components/portfolio/ProjectStudy';
import { getPortfolioStudy } from '@/data/project-studies';
import { getProjectBySlug } from '@/data/projects';

describe('Home Page', () => {
  test('introduces Priyanshu without publishing college or degree details', () => {
    render(<Home />);
    expect(
      screen.getByRole('heading', { name: /Priyanshu Chawda/i }),
    ).toBeDefined();
    expect(screen.getByText(/Native systems · Pune, India/i)).toBeDefined();
    expect(screen.queryByText(/Computer Engineering student/i)).toBeNull();
    expect(screen.queryByText(/PES Modern College of Engineering/i)).toBeNull();
    expect(screen.queryByText(/B\.Tech/i)).toBeNull();
    expect(JSON.stringify(homeMetadata)).not.toMatch(
      /PES Modern College of Engineering|B\.Tech|student/i,
    );
  });

  test('about page omits the college name and degree label', () => {
    render(<AboutPage />);
    expect(screen.queryByText(/student/i)).toBeNull();
    expect(screen.queryByText(/PES Modern College of Engineering/i)).toBeNull();
    expect(screen.queryByText(/B\.Tech/i)).toBeNull();
    expect(JSON.stringify(aboutMetadata)).not.toMatch(
      /PES Modern College of Engineering|B\.Tech/i,
    );
  });

  test('shows the six flagship projects in the requested priority order', () => {
    render(<Home />);
    const featuredNames = [
      'ScreenRecorder',
      'Portfolio',
      'Nimbule',
      'Google Health MCP',
      'VeloxCamera',
      'GemmaControl',
    ];
    const headings = screen
      .getAllByRole('heading')
      .map((heading) => heading.textContent?.trim());
    const positions = featuredNames.map((name) => headings.indexOf(name));
    expect(positions.every((position) => position >= 0)).toBe(true);
    expect(positions).toEqual([...positions].sort((a, b) => a - b));
    expect(
      screen
        .getByRole('link', { name: /Download résumé PDF/i })
        .getAttribute('href'),
    ).toBe('/documents/priyanshu-chawda-resume.pdf');
  });

  test('provides navigation to work, about and writing', () => {
    render(<Home />);
    expect(
      screen.getAllByRole('link', { name: /View selected work/i }).length,
    ).toBeGreaterThan(0);
    expect(
      screen.getByRole('link', { name: /About/i }).getAttribute('href'),
    ).toBe('/about');
    expect(
      screen
        .getByRole('link', { name: /Technical notes/i })
        .getAttribute('href'),
    ).toBe('/writing');
  });

  test('marks external project links with safe new-tab attributes', () => {
    const study = getPortfolioStudy('retenqo');
    expect(study).toBeDefined();
    render(<ProjectStudy study={study!} />);
    const externalLinks = screen
      .getAllByRole('link')
      .filter((link) => link.getAttribute('target') === '_blank');
    expect(externalLinks.length).toBeGreaterThan(0);
    externalLinks.forEach((link) =>
      expect(link.getAttribute('rel')).toContain('noopener'),
    );
  });

  test('renders project-specific freshness dates on existing project pages', () => {
    const project = getProjectBySlug('workaudit-ai');
    expect(project).toBeDefined();
    render(<ProjectDetail project={project!} />);
    expect(screen.getByText('June 1, 2026')).toBeDefined();
  });
});
