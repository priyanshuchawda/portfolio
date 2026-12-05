import { MetadataRoute } from 'next';
import { projects } from '@/data/projects';
import { projectStudies } from '@/data/project-studies';
import { writingPosts } from '@/data/writing';
import { siteConfig } from '@/lib/site';

const staticRoutes = [
  '/',
  '/about',
  '/projects',
  '/research',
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

  const projectEntriesByUrl = new Map<string, MetadataRoute.Sitemap[number]>();

  for (const project of projects) {
    const url = `${siteConfig.url}/projects/${project.slug}`;
    projectEntriesByUrl.set(url, {
      url,
      lastModified: new Date(project.updatedAt),
      changeFrequency: 'monthly',
      priority: 0.7,
    });
  }

  for (const study of projectStudies) {
    const url = `${siteConfig.url}/projects/${study.slug}`;
    if (!projectEntriesByUrl.has(url)) {
      projectEntriesByUrl.set(url, {
        url,
        changeFrequency: 'monthly',
        priority: 0.7,
      });
    }
  }

  const writingEntries = writingPosts.map((post) => ({
    url: `${siteConfig.url}/writing/${post.slug}`,
    lastModified: new Date(post.updatedAt),
    changeFrequency: 'monthly' as const,
    priority: 0.7,
  }));

  return [...staticEntries, ...projectEntriesByUrl.values(), ...writingEntries];
}
