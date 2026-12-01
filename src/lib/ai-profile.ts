import { profile } from '@/data/profile';
import { archivedStudies, featuredStudies } from '@/data/project-studies';
import { writingPosts } from '@/data/writing';
import { siteConfig } from '@/lib/site';

const publicPagePaths = [
  '/',
  '/about',
  '/projects',
  '/writing',
  '/lab',
  '/now',
  '/resume',
  '/achievements',
  '/contact',
];

export function getAiProfile() {
  const orderedStudies = [...featuredStudies, ...archivedStudies];
  const projectPages = orderedStudies.map(
    (project) => `/projects/${project.slug}`,
  );
  const articlePages = writingPosts.map((post) => `/writing/${post.slug}`);

  return {
    name: profile.name,
    url: siteConfig.url,
    image: siteConfig.profileImage,
    description: profile.bio,
    positioning: profile.headline,
    engineeringPhilosophy: profile.philosophy,
    location: profile.location,
    role: profile.role,
    education: {
      degree: profile.educationDetails.degree,
      institution: profile.educationDetails.institution,
      dates: profile.educationDetails.dates,
      location: profile.educationDetails.location,
    },
    topics: [...siteConfig.knowsAbout],
    keyPages: [...publicPagePaths, ...projectPages, ...articlePages].map(
      (path) => `${siteConfig.url}${path === '/' ? '' : path}`,
    ),
    projects: orderedStudies.map((project) => ({
      name: project.name,
      url: `${siteConfig.url}/projects/${project.slug}`,
      github: project.href,
      ...(project.websiteUrl ? { website: project.websiteUrl } : {}),
      summary: project.summary,
      status: project.status,
      evidence: project.evidence,
      limitations: project.limitation,
      ...(project.futureDirection
        ? { futureDirection: project.futureDirection }
        : {}),
      ...(project.releaseUrl ? { releases: project.releaseUrl } : {}),
    })),
    sameAs: [siteConfig.github, siteConfig.linkedin, siteConfig.twitter],
    contact: {
      email: profile.links.email,
      linkedin: profile.links.linkedin,
      github: profile.links.github,
    },
    lastUpdated: siteConfig.lastUpdated,
  } as const;
}

export function getLlmsText() {
  const pages = publicPagePaths.map(
    (path) => `- ${siteConfig.url}${path === '/' ? '' : path}`,
  );
  const orderedStudies = [...featuredStudies, ...archivedStudies];
  const projectEntries = orderedStudies.map(
    (project) =>
      `- ${project.name}: ${siteConfig.url}/projects/${project.slug} — ${project.summary}\n  Source: ${project.href}${project.websiteUrl ? `\n  Website: ${project.websiteUrl}` : ''}\n  Status: ${project.status}\n  Evidence: ${project.evidence}\n  Limits: ${project.limitation}`,
  );
  const writingEntries = writingPosts.map(
    (post) =>
      `- ${post.title}: ${siteConfig.url}/writing/${post.slug} — ${post.summary}`,
  );

  return [
    `# ${profile.name}`,
    '',
    `## Overview\n${profile.bio} ${profile.education}.`,
    `## Engineering focus\n${profile.headline}\n\n${profile.philosophy}`,
    '',
    '## Pages',
    ...pages,
    '',
    '## Selected public projects',
    ...projectEntries,
    '',
    '## Technical notes',
    ...writingEntries,
    '',
    '## Contact',
    `- Email: ${profile.links.email}`,
    `- GitHub: ${profile.links.github}`,
    `- LinkedIn: ${profile.links.linkedin}`,
    '',
  ].join('\n');
}
