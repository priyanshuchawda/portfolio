import { MetadataRoute } from 'next';
import { projects } from '@/data/projects';
import { projectStudies } from '@/data/project-studies';
import { writingPosts } from '@/data/writing';
import { siteConfig } from '@/lib/site';

const staticRoutes = [
  '/',
  '/about',
  '/projects',
  '/services',
  '/writing',
  '/achievements',
  '/contact',
  '/lab',
  '/now',
  '/resume',
];

export default function sitemap(): MetadataRoute.Sitemap {
  const staticEntries = staticRoutes.map((route) => ({
    url: `${siteConfig.url}${route === '/' ? '' : route}`,
    changeFrequency: 'monthly' as const,
    priority: route === '/' ? 1 : 0.8,
  }));

  const projectEntries = projects.map((project) => ({
    url: `${siteConfig.url}/projects/${project.slug}`,
    lastModified: new Date(project.updatedAt),
    changeFrequency: 'monthly' as const,
    priority: 0.7,
  }));

  const writingEntries = writingPosts.map((post) => ({
    url: `${siteConfig.url}/writing/${post.slug}`,
    lastModified: new Date(post.updatedAt),
    changeFrequency: 'monthly' as const,
    priority: 0.7,
  }));

  const existingProjectSlugs = new Set<string>(
    projects.map((project) => project.slug),
  );
  const additionalProjectEntries = projectStudies
    .filter((study) => !existingProjectSlugs.has(study.slug))
    .map((study) => ({
      url: `${siteConfig.url}/projects/${study.slug}`,
      changeFrequency: 'monthly' as const,
      priority: 0.7,
    }));

  return [
    ...staticEntries,
    ...projectEntries,
    ...additionalProjectEntries,
    ...writingEntries,
  ];
}
