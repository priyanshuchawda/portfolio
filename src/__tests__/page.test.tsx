import { render, screen } from '@testing-library/react';
import { describe, expect, test } from 'vitest';
import Home from '../app/page';
import { ProjectDetail } from '@/components/ProjectDetail';
import { ProjectStudy } from '@/components/portfolio/ProjectStudy';
import { getPortfolioStudy } from '@/data/project-studies';
import { getProjectBySlug } from '@/data/projects';

describe('Home Page', () => {
  test('introduces Priyanshu with the confirmed degree and graduation year', () => {
    render(<Home />);
    expect(
      screen.getByRole('heading', { name: /I like building software/i }),
    ).toBeDefined();
    expect(screen.getByText(/B\.Tech Computer Engineering/i)).toBeDefined();
    expect(screen.getByText(/Expected graduation · 2028/i)).toBeDefined();
  });

  test('shows the public-safe selected project set with evidence limits', () => {
    render(<Home />);
    expect(screen.getByText('Screen Recorder')).toBeDefined();
    expect(screen.getByText('Retenqo')).toBeDefined();
    expect(screen.getByText('Google Health MCP')).toBeDefined();
    expect(screen.getByText('CodeAudit')).toBeDefined();
    expect(
      screen.getByText(
        /Sustained 60 FPS and battery efficiency are not established/i,
      ),
    ).toBeDefined();
  });

  test('provides navigation to work, about and writing', () => {
    render(<Home />);
    expect(
      screen.getAllByRole('link', { name: /selected work/i }).length,
    ).toBeGreaterThan(0);
    expect(
      screen
        .getByRole('link', { name: /A little about me/i })
        .getAttribute('href'),
    ).toBe('/about');
    expect(
      screen
        .getByRole('link', { name: /Visit the notebook/i })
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
